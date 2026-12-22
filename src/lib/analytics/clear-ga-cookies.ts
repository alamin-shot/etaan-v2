// Removes Google Analytics' own cookies (_ga, _ga_…) after the visitor said no. They sit on the main
// domain, so every parent domain is tried.
export function clearGaCookies() {
  const parts = location.hostname.split(".");
  const domains = parts.map((_, index) => parts.slice(index).join("."));
  const names = document.cookie
    .split("; ")
    .map((cookie) => cookie.split("=")[0] ?? "")
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  for (const name of names) {
    document.cookie = `${name}=; Path=/; Max-Age=0`;
    for (const domain of domains) {
      document.cookie = `${name}=; Path=/; Max-Age=0; Domain=${domain}`;
    }
  }
}
