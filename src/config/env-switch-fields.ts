import { z } from "zod";

// Relative on purpose: next.config.ts loads this file without the @/ alias.
import { ADMIN_SWITCHES } from "./admin/modules";
import { blankToUndefined } from "./env-fields";

const PART = `(all|${ADMIN_SWITCHES.join("|")})`;
const ADMIN_MODULES_FORMAT = new RegExp(`^${PART}(\\s*,\\s*${PART})*$`);

// Switches for opening and closing the shop without a code change (plan 22 §4.11). Empty = true.
export const shopSwitchEnvFields = {
  ORDERS_OPEN: z.enum(["true", "false"]).optional(),
  SEARCH_INDEXING: z.enum(["true", "false"]).optional(),
  CUSTOMER_SIGN_IN: z.enum(["true", "false"]).optional(), // Empty = false (D-293).
  // Admin parts that are live (D-312): names from config/admin/modules.ts, or "all".
  ADMIN_MODULES: z.preprocess(
    blankToUndefined,
    z.string().regex(ADMIN_MODULES_FORMAT, "unknown admin part").optional(),
  ),
};

// Product photo hosts of the real backend (L1, D-264): where photos are shown from (next/image)
// and where the admin sends them (admin CSP). Empty with the mock (photos stay on our origin).
const httpsOrigin = z.preprocess(
  blankToUndefined,
  z
    .string()
    .regex(/^https:\/\/[a-z0-9.-]+(:\d+)?$/)
    .optional(),
);

export const mediaEnvFields = {
  MEDIA_PUBLIC_ORIGIN: httpsOrigin,
  MEDIA_UPLOAD_ORIGIN: httpsOrigin,
};
