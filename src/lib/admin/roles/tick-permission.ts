// Ticks or unticks one right of a role. Doing something in an area needs seeing it; without seeing it
// nothing of that area is left.
export function tickPermission(codes: readonly string[], code: string) {
  const area = `${code.split(".")[0]}.`;
  const view = `${area}view`;
  if (!codes.includes(code)) return [...new Set([...codes, view, code])];
  return codes.filter((one) =>
    code === view ? !one.startsWith(area) : one !== code,
  );
}
