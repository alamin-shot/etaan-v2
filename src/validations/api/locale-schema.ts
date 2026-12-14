import { z } from "zod";

import { LOCALES } from "@/constants/locales";

// `?locale=en|bn` on every localised read (D-066).
export const localeSchema = z.enum(LOCALES);

export const localeQuerySchema = z.object({ locale: localeSchema });
