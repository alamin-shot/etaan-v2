import "server-only";

import type { NextRequest } from "next/server";

import { clientIp } from "@/lib/rate-limit/client-ip";
import { hashKey } from "@/lib/security/hash-key";

// Rate-limit keys (D-090): the client IP joined with a hashed identity (email/phone), or the identity alone,
// so no plain email or phone number is ever stored as a key.
export async function byIpAnd(request: NextRequest, identity: string) {
  return `${clientIp(request.headers)}:${await hashKey(identity)}`;
}

export const byIdentity = (identity: string) => hashKey(identity);
