// Mobile gate (D-223): Performance ≥ 90 on /en pages, ≥ 88 on /bn pages (Bangla text shaping on the
// main thread; re-checked with PageSpeed Insights after the Vercel deploy). Median of 3 runs.
const { config, median } = require("./shared.cjs");

module.exports = config({
  assertMatrix: [
    {
      matchingUrlPattern: "^https://localhost:\\d+/en",
      assertions: { "categories:performance": median(0.9) },
    },
    {
      matchingUrlPattern: "^https://localhost:\\d+/bn",
      assertions: { "categories:performance": median(0.88) },
    },
  ],
});
