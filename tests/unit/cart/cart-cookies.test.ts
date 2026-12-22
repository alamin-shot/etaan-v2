import { NextRequest, NextResponse } from "next/server";
import { describe, expect, it, vi } from "vitest";

import { newCartSession, setCartCookies } from "@/lib/cart/cart-cookies";

vi.mock("@/config/env-public", () => ({
  publicEnv: { NEXT_PUBLIC_SITE_URL: "http://localhost:3000" },
}));

const session = newCartSession();
const set = (cookie: string) =>
  setCartCookies(
    new NextRequest("http://localhost/", { headers: { cookie } }),
    NextResponse.json({}),
    session,
  ).headers.getSetCookie();
const today = Math.floor(Date.now() / 86_400_000);

// A new cookie makes Next.js send the whole page again, so the bag's are renewed once a day (D-297).
describe("bag cookies", () => {
  it("are set for a new bag and by the first change of a day", () => {
    expect(set("")).toHaveLength(2);
    expect(set(`cart_sid=${session}; cart_has=${today - 1}`)).toHaveLength(2);
    expect(set(`cart_sid=${newCartSession()}; cart_has=${today}`)).toHaveLength(
      2,
    );
  });

  it("are left alone by later changes on the same day", () => {
    expect(set(`cart_sid=${session}; cart_has=${today}`)).toHaveLength(0);
  });
});
