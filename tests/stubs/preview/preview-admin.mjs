import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { connect } from "node:net";

import { killTree } from "../../../scripts/timeouts/kill-tree.mjs";
import { settings } from "../admin/accounts.mjs";
import { ok } from "../admin/answer.mjs";
import { stubAdmin } from "../admin/stub-admin.mjs";
import { addPreviewOrders } from "./add-orders.mjs";
import { passOn } from "./pass-on.mjs";

// npm run preview:admin: the shop as usual, with every admin part switched on and made-up admin
// data. Nothing is saved: Ctrl+C ends it, and .env.local stays as it is.
const PORT = Number(process.argv[2] ?? 3000);
const JSON_TYPE = { "content-type": "application/json" };

const inUse = await new Promise((resolve) => {
  const socket = connect(PORT, "localhost");
  socket.on("connect", () => resolve(socket.destroy() && true));
  socket.on("error", () => resolve(false));
});
if (inUse) {
  process.stderr.write(
    `Port ${PORT} is in use. Stop your dev server first (Ctrl+C).\n`,
  );
  process.exit(1);
}

process.loadEnvFile(".env.local");
const backend = process.env.BACKEND_API_URL;
addPreviewOrders();

async function answer(req) {
  const url = new URL(req.url, "http://preview");
  if (url.pathname.startsWith("/admin/")) return stubAdmin(req, url);
  if (url.pathname === "/content/store") return ok(settings.store);
  return passOn(req, backend);
}

const server = createServer(async (req, res) => {
  const { status, body, headers = JSON_TYPE } = await answer(req);
  res.writeHead(status, headers);
  res.end(headers === JSON_TYPE ? body && JSON.stringify(body) : body);
});
server.listen(0, "127.0.0.1", () => {
  const next = ["node_modules/next/dist/bin/next", "dev", "--port", PORT];
  const app = spawn(process.execPath, next.map(String), {
    stdio: "inherit",
    env: {
      ...process.env,
      MOCK_BACKEND: "false",
      BACKEND_API_URL: `http://127.0.0.1:${server.address().port}`,
      SHOP_HOST: `localhost:${PORT}`,
      NEXT_PUBLIC_SITE_URL: `http://localhost:${PORT}`,
      ADMIN_MODULES: "all, promoTools, brand, stockTools",
    },
  });
  process.stdout.write(
    "Admin preview: owner@staff.test, password Staff-demo-2026\n",
  );
  app.on("exit", (code) => process.exit(code ?? 0));
  for (const signal of ["SIGINT", "SIGTERM"])
    process.on(signal, () => {
      killTree(app.pid);
      process.exit(0);
    });
});
