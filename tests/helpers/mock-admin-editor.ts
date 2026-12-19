import { testRouter } from "./mock-router";
import type { HttpMethod } from "@/types/data-source/request";

// Calls into the mock product editor routes (A2 batch 4), shared by the editor mock tests.
export const adminCall = (
  method: HttpMethod,
  path: `/${string}`,
  token: string,
  body?: unknown,
) =>
  testRouter({
    method,
    path,
    body,
    headers: { authorization: `Bearer ${token}` },
  });

let counter = 0;

// A valid new product (men's shirt, S–XXL set); a fresh slug each call.
export function newProduct(overrides: Record<string, unknown> = {}) {
  counter += 1;
  return {
    name: `Test shirt ${counter}`,
    slug: `test-shirt-${counter}`,
    description: "A test shirt.",
    categoryId: "men/shirts",
    ageGroup: null,
    productType: "shirt",
    fit: null,
    season: null,
    status: "draft",
    colours: ["white", "navy"],
    sizes: ["M", "L"],
    price: 150000,
    compareAtPrice: null,
    seoTitle: "",
    seoDescription: "",
    photos: [],
    lowStockThreshold: 5,
    ...overrides,
  };
}

// A product that may go live: active, with one uploaded photo per colour (D-264).
export async function liveProduct(
  token: string,
  overrides: Record<string, unknown> = {},
) {
  const { photosFor } = await import("./mock-media");
  const base = newProduct({ status: "active", ...overrides });
  return { ...base, photos: await photosFor(token, base.colours) };
}
