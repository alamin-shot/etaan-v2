import { spawn } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";

// One signed-in Lighthouse run in its own process, stopped after `limitMs`. Returns the report.
export async function runLighthouse({
  url,
  preset,
  cookie,
  file,
  chrome,
  stop,
}) {
  rmSync(file, { force: true }); // never read an older report after a failed run
  const child = spawn(
    process.execPath,
    [
      "node_modules/lighthouse/cli/index.js",
      url,
      ...(preset === "desktop" ? ["--preset=desktop"] : []),
      `--extra-headers=${JSON.stringify({ Cookie: cookie })}`,
      "--only-categories=performance,accessibility,best-practices",
      "--output=json",
      `--output-path=${file}`,
      "--chrome-flags=--headless=new",
      "--quiet",
    ],
    {
      stdio: "ignore",
      env: { ...process.env, CHROME_PATH: chrome },
      detached: process.platform !== "win32",
    },
  );
  const limitMs = 120_000;
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      stop(child.pid);
      reject(new Error(`Lighthouse took over ${limitMs / 1000} s on ${url}`));
    }, limitMs);
    child.on("exit", () => {
      clearTimeout(timer);
      resolve();
    });
  });
  return JSON.parse(readFileSync(file, "utf8"));
}
