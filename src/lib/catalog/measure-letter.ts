// 0 → "A", 1 → "B"…: ties a measurement to its line on the diagram, the same in both languages.
export function measureLetter(index: number) {
  return String.fromCharCode("A".charCodeAt(0) + index);
}
