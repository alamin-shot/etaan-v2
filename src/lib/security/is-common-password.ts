import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";

// SecLists 10k-most-common (D-094), loaded once per server process and kept in memory.
const LIST_PATH = path.join(
  process.cwd(),
  "src/lib/security/data/common-passwords.txt",
);

let cached: Promise<Set<string>> | undefined;

function loadList() {
  cached ??= readFile(LIST_PATH, "utf8").then(
    (text) =>
      new Set(
        text
          .split("\n")
          .map((line) => line.trim().toLowerCase())
          .filter(Boolean),
      ),
  );
  return cached;
}

// Case-insensitive, as the contract says (API-CONTRACTS "Password policy").
export async function isCommonPassword(password: string): Promise<boolean> {
  return (await loadList()).has(password.toLowerCase());
}
