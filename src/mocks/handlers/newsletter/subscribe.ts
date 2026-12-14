import { noContent } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { newsletterRequestSchema } from "@/validations/api/newsletter-request-schema";
import type { MockHandler } from "@/types/mocks/handler";

// POST /newsletter/subscribe: 204 for every valid email, new or not (no enumeration, D-139).
// The real backend sends the double opt-in email; the mock stores nothing (read-only M3, D-213).
export const subscribeNewsletter: MockHandler = (request) => {
  const input = validateInput(newsletterRequestSchema, request.body);
  return input.ok ? noContent() : input.response;
};
