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
];

const median = (minScore) => [
  "error",
  { minScore, aggregationMethod: "median" },
];

// Every page: Accessibility and Best Practices ≥ 90. SEO 100 except search, which is noindex on purpose.
const common = [
  {
    matchingUrlPattern: ".*",
    assertions: {
      "categories:accessibility": median(0.9),
      "categories:best-practices": median(0.9),
    },
  },
  {
    matchingUrlPattern: "^(?!.*/search).*$",
    assertions: { "categories:seo": median(1) },
  },
];

function config({ preset, assertMatrix }) {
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
      upload: { target: "filesystem", outputDir: ".lighthouseci/reports" },
    },
  };
}

module.exports = { config, median };
