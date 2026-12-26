import type { AppError } from "@/types/api/result";

// The sentence for an error code; the general one when the code has none.
export const problemText = (
  { code }: Pick<AppError, "code">,
  texts: Readonly<Record<string, string>>,
  failed: string,
) => texts[code] ?? failed;
