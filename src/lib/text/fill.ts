// Replaces {name} placeholders in dictionary text, e.g. fill("Page {n}", { n: "2" }).
export function fill(
  template: string,
  values: Record<string, string | number>,
) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
