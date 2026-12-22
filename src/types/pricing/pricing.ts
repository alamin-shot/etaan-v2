// Server-side pricing (§18.2, D-051): integer poisha everywhere.
export type PricedLine = { price: number; qty: number };

export type DeliveryRule = { fee: number; freeFrom: number };

export type PriceBreakdown = {
  subtotal: number;
  /** null until the address is known. */
  delivery: number | null;
  total: number;
};
