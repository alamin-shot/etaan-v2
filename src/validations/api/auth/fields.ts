import { z } from "zod";

// Field rules shared by the auth contract schemas (API-CONTRACTS "Auth", D-092, D-091).
export const emailSchema = z.email().max(254);

// Bangladesh mobile numbers only, E.164 (+8801[3-9]XXXXXXXX). The form converts local input.
export const bdPhoneSchema = z.string().regex(/^\+8801[3-9]\d{8}$/);

// Contract length 8–128 (D-092). The common-password check runs on the server only (D-094).
export const passwordSchema = z.string().min(8).max(128);

export const otpCodeSchema = z.string().regex(/^\d{6}$/);

export const tokenSchema = z.string().min(16).max(512);
