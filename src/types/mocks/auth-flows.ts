import type { MailboxMessage } from "@/types/api/auth";

// A sent SMS code (stored by its SHA-256 only); invalidated after 5 wrong tries (D-090).
export type OtpRecord = { codeDigest: string; tries: number };

export type OtpCheck = "ok" | "incorrect" | "invalidated";

// A one-time email link (verify email, reset password) and the account it belongs to.
export type LinkPurpose = "verify-email" | "reset-password";
export type LinkRecord = { userId: string };

// A phone sign-up waiting for its SMS code (D-237); the account is created only after the code.
export type PendingRegistration = {
  firstName: string;
  lastName: string;
  passwordHash: string;
  acceptedTermsAt: string;
};

// What a mock "sends": stored in the demo mailbox of the browser that asked (D-229).
export type OutgoingMessage = Omit<MailboxMessage, "id" | "sentAt">;
