// An object without some of its fields.
export function without<T extends object, K extends keyof T>(
  value: T,
  ...names: K[]
): Omit<T, K> {
  const copy: Omit<T, K> & Partial<Pick<T, K>> = { ...value };
  for (const name of names) delete copy[name];
  return copy;
}
