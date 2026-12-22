// CI check (§14.7, plan 06 §3.8): a package that runs code while it is installed must be known and
// approved here. Fails on any other one. Usage: node check-install-scripts.mjs [lockfile]
import { readFileSync } from "node:fs";

// fsevents: macOS file watching, optional, a prebuilt binary; pulled in by Playwright and Vite.
const APPROVED = ["fsevents"];

const lock = JSON.parse(
  readFileSync(process.argv[2] ?? "package-lock.json", "utf8"),
);
const unknown = Object.entries(lock.packages ?? {})
  .filter(([, info]) => info.hasInstallScript)
  .map(([path]) => path.split("node_modules/").at(-1))
  .filter((name) => !APPROVED.includes(name));

if (unknown.length) {
  process.stderr.write(
    `Packages with an install script that nobody approved: ${unknown.join(", ")}\n`,
  );
  process.exit(1);
}
process.stdout.write("Install scripts: only approved packages.\n");
