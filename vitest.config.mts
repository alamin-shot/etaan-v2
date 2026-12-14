import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Windows: started from a path with a lower-case drive letter ("d:\Etaan", which Git Bash gives
// after `cd /d/...`), Vitest loads itself twice and every suite fails with "failed to find the
// current suite" (D-218). Stop at once with a message that says what to do instead.
const cwd = process.cwd();
if (/^[a-z]:/.test(cwd)) {
  throw new Error(
    `Start Vitest from ${cwd[0].toUpperCase()}${cwd.slice(1)} (upper-case drive letter), not ${cwd}.`,
  );
}

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup/vitest.setup.ts"],
  },
});
