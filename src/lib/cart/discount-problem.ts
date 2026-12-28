import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import { minSpendMetaSchema } from "@/validations/api/cart/discount-schemas";
import type { AppError } from "@/types/api/result";
import type { CartLabels } from "@/types/components/features/cart";

// Why a code wasn't taken. One text for unknown, ended and used up, so nobody can guess codes.
export function discountProblem(
  { code, meta }: Pick<AppError, "code" | "meta">,
  t: CartLabels,
) {
  if (code === "RATE_LIMITED") return t.codeTooMany;
  if (code === "CODE_INVALID" || code === "VALIDATION_FAILED")
    return t.codeInvalid;
  if (code === "CODE_NO_MATCH") return t.codeNoMatch;
  if (code !== "CODE_MIN_SPEND") return t.failed;
  const parsed = minSpendMetaSchema.safeParse(meta);
  return parsed.success
    ? fill(t.codeMinSpend, { amount: formatMoney(parsed.data.minSpend.amount) })
    : t.codeInvalid;
}
