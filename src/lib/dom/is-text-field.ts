const TEXT_INPUT_TYPES = [
  "text",
  "email",
  "tel",
  "search",
  "password",
  "number",
  "url",
];

// True while the user types somewhere (login prompts wait for blur, D-230).
export function isTextField(element: Element | null) {
  if (!element) return false;
  if (element instanceof HTMLTextAreaElement) return true;
  if (element instanceof HTMLElement && element.isContentEditable) return true;
  return (
    element instanceof HTMLInputElement &&
    TEXT_INPUT_TYPES.includes(element.type)
  );
}
