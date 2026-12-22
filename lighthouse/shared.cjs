// Shared Lighthouse CI settings (D-223). Pages are served over HTTP/2 by scripts/lighthouse/serve-h2.mjs.
const origin = `https://localhost:${process.env.LH_H2_PORT ?? 8444}`;

// Every page type of the store, no language prefix (D-238).
const paths = [
  "/",
  "/c/men",
  "/c/women",
  "/c/juniors",
  "/c/men/topwear",
  "/c/men/shirts",
  "/c/sale",
  "/p/oxford-shirt",
  "/search?q=shirt",
  "/size-guide",
  "/about",
  "/contact",
  "/faq",
  "/shipping",
  "/returns-policy",
  "/privacy",
  "/terms",
  "/login",
  "/cart",
  "/track",
];

const median = (minScore) => [
  "error",
  { minScore, aggregationMethod: "median" },
];

// Every page: Accessibility and Best Practices ≥ 90. SEO 100 except the pages that are noindex on
// purpose (§3.7).
const common = [
  {
    matchingUrlPattern: ".*",
    assertions: {
      "categories:accessibility": median(0.9),
      "categories:best-practices": median(0.9),
    },
  },
  {
    matchingUrlPattern: "^(?!.*/(search|login|cart|track)).*$",
    assertions: { "categories:seo": median(1) },
  },
];

// Each gate writes to its own folder (D-242), so a desktop run never overwrites the mobile reports.
function config({ preset, assertMatrix, outputDir }) {
  return {
    ci: {
      collect: {
        url: paths.map((p) => origin + p),
        numberOfRuns: 3,
        startServerCommand: "node scripts/lighthouse/serve-h2.mjs",
        startServerReadyPattern: "h2 ready",
        startServerReadyTimeout: 180000,
        settings: {
          ...(preset ? { preset } : {}),
          chromeFlags: "--headless=new --ignore-certificate-errors",
        },
      },
      assert: { assertMatrix: [...common, ...assertMatrix] },
      upload: { target: "filesystem", outputDir },
    },
  };
}

module.exports = { config, median };
