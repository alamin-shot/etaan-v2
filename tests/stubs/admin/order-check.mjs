import { refuse } from "./answer.mjs";
import { price } from "./order-pricing.mjs";

export const STOCK = 12;

/** Lines and totals, or why the backend refuses them. */
export const checked = (body, staff) => {
  const result = price({
    ...body,
    districtCode: body.address?.districtCode ?? body.districtCode,
  });
  if (
    body.discount?.kind === "percent" &&
    body.discount.value > 10 &&
    !staff.permissions.includes("orders.discount")
  )
    return { refused: refuse(403, "DISCOUNT_TOO_HIGH") };
  if (body.lines.some(({ qty }) => qty > STOCK))
    return { refused: refuse(409, "OUT_OF_STOCK") };
  if (body.total !== result.pricing.total.amount)
    return { refused: refuse(409, "TOTAL_CHANGED") };
  return result;
};
