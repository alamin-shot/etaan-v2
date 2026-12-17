// Desktop gate (D-223): Performance ≥ 90 on every page. Median of 3 runs.
const { config, median } = require("./shared.cjs");

module.exports = config({
  preset: "desktop",
  outputDir: ".lighthouseci/desktop",
  assertMatrix: [
    {
      matchingUrlPattern: ".*",
      assertions: { "categories:performance": median(0.9) },
    },
  ],
});
