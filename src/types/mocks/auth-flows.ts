import type { MailboxMessage } from "@/types/api/auth";

// A sent sign-in code (stored by its SHA-256 only); invalidated after 5 wrong tries (D-090).
export type OtpRecord = { codeDigest: string; tries: number };

export type OtpCheck = "ok" | "incorrect" | "invalidated";

// What a mock "sends": stored in the demo mailbox of the browser that asked (D-229).
export type OutgoingMessage = Omit<MailboxMessage, "id" | "sentAt">;
