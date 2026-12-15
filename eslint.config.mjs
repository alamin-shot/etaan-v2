import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsxA11y from "eslint-plugin-jsx-a11y";

// Where eslint-config-next loads its plugins; other files (lighthouse/*.cjs) get base rules (D-223).
const codeFiles = ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // jsx-a11y is already registered by eslint-config-next; enable its full recommended rule set.
  { files: codeFiles, rules: jsxA11y.flatConfigs.recommended.rules },
  {
    files: codeFiles,
    rules: {
      "no-console": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      "import/order": "error",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/app/*"],
              message:
                "Hooks live in @/hooks and types in @/types; src/app holds routes only (D-178).",
            },
            {
              group: ["../*"],
              message:
                "Use the @/ alias instead of parent-relative imports (§1.4).",
            },
            {
              group: ["@/mocks", "@/mocks/*"],
              message:
                "Only the data-source resolver may import mocks (D-001, §11.7).",
            },
          ],
        },
      ],
    },
  },
  {
    // The resolver and the mock layer itself may import @/mocks.
    files: ["src/lib/data-source/resolve-data-source.ts", "src/mocks/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/app/*"],
              message: "src/app holds routes only (D-178).",
            },
            { group: ["../*"], message: "Use the @/ alias (§1.4)." },
          ],
        },
      ],
    },
  },
  {
    // LHCI loads its config with require(), so these files are CommonJS (D-223).
    files: ["lighthouse/**/*.cjs"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  {
    // Dev scripts run with plain Node (no @/ alias) and read mock data files by relative path.
    files: ["scripts/**"],
    rules: { "no-restricted-imports": "off" },
  },
  {
    // Tests live outside src/ and import their helpers by relative path.
    files: ["tests/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/app/*"],
              message: "src/app holds routes only (D-178).",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
    "playwright-report/**",
  ]),
]);

export default eslintConfig;
