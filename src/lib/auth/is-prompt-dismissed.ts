import { PROMPT_DISMISS_MS } from "@/constants/auth/login-prompts";

// A dismissed prompt stays hidden for 7 days (D-230).
export function isPromptDismissed(dismissedAt: number | null, now: number) {
  return dismissedAt !== null && now - dismissedAt < PROMPT_DISMISS_MS;
}
