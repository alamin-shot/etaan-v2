// "wholesale, friend" → ["wholesale", "friend"], each once.
export const toTags = (text: string) => [
  ...new Set(
    text
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
  ),
];

export const tagsText = (tags: readonly string[] = []) => tags.join(", ");
