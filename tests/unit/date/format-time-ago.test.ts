import { describe, expect, it } from "vitest";

import { formatTimeAgo } from "@/lib/date/format-time-ago";

const NOW = Date.parse("2026-12-21T12:00:00Z");

describe("formatTimeAgo", () => {
  it.each([
    ["2026-12-21T11:55:00Z", "5 min. ago"],
    ["2026-12-21T10:00:00Z", "2 hr. ago"],
    ["2026-12-20T11:00:00Z", "yesterday"],
    ["2026-12-11T12:00:00Z", "10 days ago"],
    // A clock slightly ahead never says "in 1 minute".
    ["2026-12-21T12:01:00Z", "this minute"],
  ])("%s → %s", (iso, text) => {
    expect(formatTimeAgo(iso, NOW)).toBe(text);
  });
});
