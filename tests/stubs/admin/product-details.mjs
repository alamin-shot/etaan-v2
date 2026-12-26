import { ok, refuse, save } from "./answer.mjs";
import { PRODUCTS } from "./products.mjs";

const details = new Map();

export function detailOf({ id }) {
  const row = PRODUCTS.find((one) => one.id === id);
  if (row && !details.has(id))
    details.set(id, {
      id,
      name: row.name,
      slug: id,
      description: "Soft, light and made in Dhaka.",
      categoryId: "men/shirts",
      ageGroup: null,
      productType: "shirt",
      fit: null,
      season: null,
      status: "active",
      colours: ["white"],
      sizes: ["M", "L"],
      price: row.price.amount,
      compareAtPrice: null,
      lowStockThreshold: 5,
      details: ["100% cotton"],
      care: ["Machine wash cold"],
      modelInfo: null,
      photos: [
        {
          mediaId: `seed_${id}`,
          colour: "white",
          alt: row.name,
          url: "/mock/products/dress-beige-back.webp",
          width: 1200,
          height: 1600,
        },
      ],
      stock: [
        { colour: "white", size: "M", qty: 12 },
        { colour: "white", size: "L", qty: 4 },
      ],
      version: 1,
      deletable: false,
      formerSlugs: [],
      updatedAt: row.updatedAt,
    });
  return details.get(id);
}

export const PRODUCT_DETAILS = {
  "GET /products/:id": ({ params }) => {
    const product = detailOf(params);
    return product ? ok(product) : refuse(404, "NOT_FOUND");
  },
  "PATCH /products/:id": ({ params, body: { photos, ...body } }) => {
    const product = detailOf(params);
    const kept = product.photos.filter((photo) =>
      photos.some(({ mediaId }) => mediaId === photo.mediaId),
    );
    const failed = save(product, { ...body, photos: kept });
    if (failed) return failed;
    const row = PRODUCTS.find(({ id }) => id === params.id);
    Object.assign(row, { name: body.name, status: body.status });
    row.price = { ...row.price, amount: body.price };
    return ok(product);
  },
  "PATCH /products/:id/stock": ({ params, body: { changes } }) => {
    const { stock } = detailOf(params);
    for (const { colour, size, to } of changes)
      stock.find((one) => one.colour === colour && one.size === size).qty = to;
    return ok({ stock });
  },
};
