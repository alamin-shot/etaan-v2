// A cell a spreadsheet would run as a formula (= + - @, tab, carriage return) gets a leading
// apostrophe, so an exported product name can never execute (CSV injection, OWASP).
export function csvSafe(value: string) {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}
