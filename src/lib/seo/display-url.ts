// An address as Google shows it under a result: "etaan.com › men › shirts" (L4, D-278).
export function displayUrl(siteUrl: string, path: string) {
  const host = new URL(siteUrl).host.replace(/^www\./, "");
  return [host, ...path.split("/").filter(Boolean)].join(" › ");
}
