import { AUDIENCES } from "@/constants/catalog/audiences";

import type { AudienceId } from "@/types/api/content";

export function isAudience(value: string): value is AudienceId {
  return AUDIENCES.some((audience) => audience === value);
}
