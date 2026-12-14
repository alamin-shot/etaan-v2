import type { MockSettings } from "@/types/mocks/handler";

// Server time for mocks; MOCK_NOW pins it so flash-sale countdowns can be tested (D-034).
export function mockNow(settings: MockSettings) {
  return settings.now ? new Date(settings.now) : new Date();
}
