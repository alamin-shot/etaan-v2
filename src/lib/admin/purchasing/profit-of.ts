// Price minus cost, and that as a part of the price ("40%"); null while the cost isn't known.
export function profitOf(price: number, cost: number | null) {
  if (cost === null) return { profit: null, margin: null };
  const profit = price - cost;
  return {
    profit,
    margin: price > 0 ? Math.round((profit / price) * 100) : null,
  };
}
