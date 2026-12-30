import { expect, test } from "@playwright/test";

// The home hero's video (D-343): the right cut per screen, a phone's full first screen, the pause button.
const SCREENS = [
  { name: "phone", width: 390, height: 740, cut: "tall" },
  { name: "desktop", width: 1280, height: 800, cut: "wide" },
];

for (const { name, width, height, cut } of SCREENS) {
  test(`hero video plays and pauses on a ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const video = page.locator("main video");
    await expect(video).toHaveAttribute("data-shown", "true");
    const state = await video.evaluate((el: HTMLVideoElement) => ({
      src: el.currentSrc,
      muted: el.muted,
      loop: el.loop,
    }));
    expect(state.src).toContain(`-${cut}.`);
    expect(state).toMatchObject({ muted: true, loop: true });

    await page.getByRole("button", { name: "Pause video" }).click();
    await expect(video).toHaveJSProperty("paused", true);
    // Away and back: a video the visitor paused stays paused.
    await page.evaluate(() => scrollTo(0, 3000));
    await page.evaluate(() => scrollTo(0, 0));
    await expect(video).toHaveJSProperty("paused", true);
    await page.getByRole("button", { name: "Play video" }).click();
    await expect(video).toHaveJSProperty("paused", false);
    await page.evaluate(() => scrollTo(0, 3000));
    await expect(video).toHaveJSProperty("paused", true);
  });
}

test("the hero ends exactly at the bottom of a phone's screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 740 });
  await page.goto("/");
  const box = await page.locator("main section").first().boundingBox();
  expect(Math.round((box?.y ?? 0) + (box?.height ?? 0))).toBe(740);
});

test("reduced motion keeps the photo and loads no video", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("main video")).toHaveCount(0);
});

test("the video file is cached for a year", async ({ request }) => {
  const answer = await request.head("/video/home-hero-1-tall.av1.mp4");
  expect(answer.status()).toBe(200);
  expect(answer.headers()["cache-control"]).toContain("max-age=31536000");
});
