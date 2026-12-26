import type { RichText } from "@/types/api/content";

// The words of a text without bold and links.
export const plainText = (text: RichText) =>
  typeof text === "string" ? text : text.map((part) => part.text).join("");
