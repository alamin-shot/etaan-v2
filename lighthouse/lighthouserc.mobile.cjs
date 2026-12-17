// Mobile gate (D-223, D-238): Performance ≥ 90 on every page (English only, one gate). Median of
// 3 runs; re-checked with PageSpeed Insights after the Vercel deploy.
const { config, median } = require("./shared.cjs");

module.exports = config({
  outputDir: ".lighthouseci/mobile",
  assertMatrix: [
    {
      matchingUrlPattern: ".*",
      assertions: { "categories:performance": median(0.9) },
    },
  ],
});
