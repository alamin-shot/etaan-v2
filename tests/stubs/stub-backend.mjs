import { createServer } from "node:http";

import { shopGet } from "../helpers/server-call.ts";
import { shopPromo, withPicture } from "./admin/shop-promo.mjs";
import { shopContent } from "./admin/shop-content.mjs";
import { stubAdmin } from "./admin/stub-admin.mjs";

// A tiny "real backend" for the e2e cache test (D-219): it starts without the new items, answers 404
// for them, and creates one on POST /__create. Everything else is read from the mock-backed
// production server through its Server Function, which has the same contract.
const [port, source] = [process.argv[2], process.argv[3]];
const created = { products: new Set(), categories: new Set() };

const send = (res, status, body) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(body && JSON.stringify(body));
};
const notFound = (res) =>
  send(res, 404, {
    error: { status: 404, code: "NOT_FOUND", message: "Not found." },
  });
const read = async (path) => (await shopGet(source, path)).body;

async function category(res, path, search) {
  const body = await read(`/catalog/categories/men/shirts${search}`);
  body.data.category.path = path.split("/");
  body.data.category.name = `Created ${path}`;
  send(res, 200, body);
}

async function tree(res, search) {
  const body = await read(`/catalog/categories${search}`);
  for (const path of created.categories) {
    const leaf = body.data[0].children[0].children[0];
    body.data[0].children[0].children.push({ ...leaf, path: path.split("/") });
  }
  send(res, 200, body);
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://stub");
  const { pathname, search, searchParams } = url;
  if (pathname.startsWith("/admin/")) {
    const { status, body } = await stubAdmin(req, url);
    return send(res, status, body);
  }
  const own = shopContent(pathname) ?? shopPromo(pathname);
  if (own) return send(res, own.status, own.body);
  if (pathname === "/__create") {
    created[searchParams.get("kind")].add(searchParams.get("path"));
    return send(res, 200, {});
  }
  if (pathname === "/catalog/product-index") {
    const updatedAt = "2026-12-01T10:00:00+06:00";
    const slugs = ["oxford-shirt", ...created.products];
    return send(res, 200, { data: slugs.map((slug) => ({ slug, updatedAt })) });
  }
  if (pathname === "/catalog/categories") return tree(res, search);
  const product = /^\/catalog\/products\/(e2e-[^/]+)(\/.*)?$/.exec(pathname);
  if (product) {
    const [, slug, rest = ""] = product;
    if (!created.products.has(slug)) return notFound(res);
    const body = await read(`/catalog/products/oxford-shirt${rest}${search}`);
    if (!rest) Object.assign(body.data, { slug, name: `Created ${slug}` });
    return send(res, 200, body);
  }
  const path = /^\/catalog\/categories\/(men\/e2e-.+)$/.exec(pathname)?.[1];
  if (path) {
    return created.categories.has(path)
      ? category(res, path, search)
      : notFound(res);
  }
  if (searchParams.get("category")?.startsWith("men/e2e-")) {
    searchParams.set("category", "men/shirts");
    return send(res, 200, await read(`${pathname}?${searchParams}`));
  }
  const upstream = await shopGet(source, `${pathname}${search}`);
  if (pathname === "/promotions/flash-sales/active") withPicture(upstream.body);
  send(res, upstream.status, upstream.body);
}).listen(Number(port));
