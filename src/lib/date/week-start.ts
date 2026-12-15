// First day of the week from the Intl locale data (CLDR via Intl): 0 = Sunday … 6 = Saturday.
// en-BD gives Sunday; browsers without getWeekInfo (e.g. Firefox) fall back to Sunday too.
export function weekStart(intlLocale: string) {
  const locale = new Intl.Locale(intlLocale);
  const info =
    "getWeekInfo" in locale && typeof locale.getWeekInfo === "function"
      ? locale.getWeekInfo()
      : null;
  const firstDay =
    info && typeof info.firstDay === "number" ? info.firstDay : 7;
  return firstDay % 7;
}
