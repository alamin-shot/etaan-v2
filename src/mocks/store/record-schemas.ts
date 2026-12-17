import { z } from "zod";

import { oauthProviderSchema } from "@/validations/api/auth/oauth-schemas";
import type {
  AccessTokenRecord,
  MockUserRecord,
  RefreshTokenRecord,
  TokenFamilyRecord,
} from "@/types/mocks/auth";

// Store values come back as `unknown`; every read is checked against these shapes.
export const userRecordSchema: z.ZodType<MockUserRecord> = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  emailVerified: z.boolean(),
  phoneVerified: z.boolean(),
  // Older stored users have no list yet.
  providers: z.array(oauthProviderSchema).default([]),
  createdAt: z.string(),
});

export const accessTokenRecordSchema: z.ZodType<AccessTokenRecord> = z.object({
  userId: z.string(),
  familyId: z.string(),
  expiresAt: z.number(),
});

export const refreshTokenRecordSchema: z.ZodType<RefreshTokenRecord> = z.object(
  {
    userId: z.string(),
    familyId: z.string(),
    expiresAt: z.number(),
    remember: z.boolean(),
    usedAt: z.number().nullable(),
    rotatedTo: z
      .object({
        accessToken: z.string(),
        refreshToken: z.string(),
        accessExpiresAt: z.number(),
        refreshExpiresAt: z.number(),
        remember: z.boolean(),
      })
      .nullable(),
  },
);

export const tokenFamilyRecordSchema: z.ZodType<TokenFamilyRecord> = z.object({
  userId: z.string(),
  revoked: z.boolean(),
});

export const idSchema = z.string().min(1);
