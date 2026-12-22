import { spawn } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";

import { chromium } from "@playwright/test";

import { runLighthouse } from "./lighthouse/run-lighthouse.mjs";
import { staffCookie } from "./lighthouse/staff-cookie.mjs";
import { killTree } from "./timeouts/kill-tree.mjs";
import { waitForHttp } from "./timeouts/wait-for-http.mjs";

// Signed-in Lighthouse for the admin pages (D-276): median of 3 runs, every score ≥ 90 (D-039).
// Serves the existing build (run `npm run build` first) on its own port and mock store; the server
// is always stopped at the end, whatever happens.
const port = Number(process.env.LH_ADMIN_PORT ?? 3105);
const base = `http://localhost:${port}`;
const store = ".mock-store/lighthouse-admin";
const out = ".lighthouseci/admin";
// Optional: which form factors and pages, e.g. `npm run lighthouse:admin -- mobile products`.
const only = process.argv.slice(2);
const pick = (list, name) => {
  const wanted = list.filter((item) => only.includes(name(item)));
  return wanted.length ? wanted : list;
};
const presets = pick(["mobile", "desktop"], (preset) => preset);
const pages = pick(
  [
    "",
    "products",
    "products/prd_008",
    "products/new",
    "orders",
    "categories",
    "categories/men/shirts",
    "seo",
    "seo/pages/home",
  ],
  (page) => page,
).map((page) => (page ? `/admin/${page}` : "/admin"));
const say = (text) => process.stdout.write(`${text}\n`);
const median = (list) => list.toSorted((a, b) => a - b)[list.length >> 1];

rmSync(store, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "--port", String(port)],
  {
    stdio: "ignore",
    detached: process.platform !== "win32",
    env: {
      ...process.env,
      MOCK_BACKEND: "true",
      MOCK_STORE_DIR: store,
      SHOP_HOST: `localhost:${port}`,
    },
  },
);
const isAlive = () => server.exitCode === null;

let failed = false;
try {
  await waitForHttp(`${base}/admin/login`, 60_000, isAlive);
  const cookie = await staffCookie(chromium, base);
  const chrome = chromium.executablePath();
  for (const preset of presets) {
    for (const path of pages) {
      const runs = [];
      for (let run = 1; run <= 3; run += 1) {
        const file = `${out}/${preset}${path.replaceAll("/", "_")}-${run}.json`;
        const url = base + path;
        const options = { url, preset, cookie, file, chrome, stop: killTree };
        runs.push(await runLighthouse(options));
      }
      if (runs.some((run) => new URL(run.finalDisplayedUrl).pathname !== path))
        throw new Error(`${path} redirected: not signed in`);
      const scores = Object.keys(runs[0].categories).map((id) =>
        Math.round(median(runs.map((run) => run.categories[id].score)) * 100),
      );
      if (scores.some((score) => score < 90)) failed = true;
      const all = runs.map((run) => run.categories.performance.score * 100);
      say(
        `${preset} ${path} ${scores.join("/")} (performance runs: ${all.map(Math.round).join(", ")})`,
      );
    }
  }
} catch (error) {
  failed = true;
  say(String(error));
} finally {
  killTree(server.pid);
  rmSync(store, { recursive: true, force: true, maxRetries: 5 });
}
process.exit(failed ? 1 : 0);
