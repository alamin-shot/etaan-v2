import { z } from "zod";

// Field rules shared by the auth contract schemas (API-CONTRACTS "Auth", D-091, D-240).
export const emailSchema = z.email().max(254);

// Bangladesh mobile numbers only, E.164 (+8801[3-9]XXXXXXXX). The form converts local input.
export const bdPhoneSchema = z.string().regex(/^\+8801[3-9]\d{8}$/);

export const otpCodeSchema = z.string().regex(/^\d{6}$/);
