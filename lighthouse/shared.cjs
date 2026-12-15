// Shared Lighthouse CI settings (D-223). Pages are served over HTTP/2 by scripts/lighthouse/serve-h2.mjs.
const origin = `https://localhost:${process.env.LH_H2_PORT ?? 8444}`;

const paths = [
  "/en",
  "/bn",
  "/en/c/men",
  "/bn/c/men",
  "/en/c/men/topwear",
  "/bn/c/men/topwear",
  "/en/c/sale",
  "/en/p/oxford-shirt",
  "/bn/p/oxford-shirt",
  "/en/search?q=shirt",
  "/en/size-guide",
  "/en/shipping",
  "/en/faq",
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
