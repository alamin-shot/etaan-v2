import type { Result } from "@/types/api/result";
import type { ReturnActionsProps } from "@/types/components/pages/admin-return";

export type TextStepInput = Pick<ReturnActionsProps, "t" | "ui"> & {
  work: (text: string, key: string) => Promise<Result<unknown>>;
};
