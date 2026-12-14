const MAX_TAKA = 10_000_000;

function toTaka(value: string | undefined) {
  if (!value || !/^\d{1,8}$/.test(value)) return undefined;
  const taka = Number(value);
  return taka <= MAX_TAKA ? taka : undefined;
}

// "?price=500-2000" (whole taka) → { priceMin: 500, priceMax: 2000 }. Either side may be empty
// ("500-", "-2000"); a reversed range is swapped; anything else is ignored.
export function parsePriceRange(value: string | undefined) {
  const [low, high, extra] = (value ?? "").split("-");
  if (extra !== undefined) return {};
  const min = toTaka(low);
  const max = toTaka(high);
  if (min !== undefined && max !== undefined && min > max) {
    return { priceMin: max, priceMax: min };
  }
  return {
    ...(min !== undefined ? { priceMin: min } : {}),
    ...(max !== undefined ? { priceMax: max } : {}),
  };
}
