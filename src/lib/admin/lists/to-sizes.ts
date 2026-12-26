// "S, M ,, L" → ["S", "M", "L"], each once.
export const toSizes = (text: string) => [
  ...new Set(
    text
      .split(",")
      .map((size) => size.trim())
      .filter(Boolean),
  ),
];
