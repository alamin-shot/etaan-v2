import { settings } from "./accounts.mjs";
import { ok } from "./answer.mjs";
import { codes, statusOf } from "./discounts.mjs";
import { uploaded } from "./uploads.mjs";

// What customers see of plan 27: the shop's details, pictures of codes, uploaded files. null: not
// one of these addresses.
export function shopPromo(pathname) {
  if (pathname === "/content/store") return ok(settings.store);
  if (pathname === "/promotions/banners/active") {
    const running = codes.filter(
      (one) => one.banner && statusOf(one) === "active",
    );
    return ok(running.map(({ id, banner }) => ({ id, ...banner })));
  }
  const id = /^\/media\/([^/]+)$/.exec(pathname)?.[1];
  return id ? uploaded(id) : null;
}

const picture = (screen, width, height) => ({
  src: `/mock/banners/promo-sale-${screen}.webp`,
  alt: "Winter sale picture",
  width,
  height,
});

/** The running flash sales with a picture (plan 27). */
export function withPicture({ data }) {
  for (const sale of data)
    sale.banner = {
      desktopImage: picture("desktop", 2400, 1000),
      mobileImage: picture("mobile", 1080, 1350),
    };
}
