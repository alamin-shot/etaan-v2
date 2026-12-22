import { adminStock, isDeletable } from "@/mocks/admin/products/facts";
import { coverImages } from "@/mocks/helpers/product-photos";
import { findCategory } from "@/mocks/helpers/find-category";
import type {
  AdminProductQuery,
  AdminProductRow,
} from "@/types/api/admin/products";
import type { MockCatalog, MockProduct } from "@/types/mocks/catalog";

const money = (amount: number) => ({ amount, currency: "BDT" as const });

export const updatedAtOf = (product: MockProduct) =>
  product.updatedAt ?? product.publishedAt;

// "Men · Shirts" for a leaf category id.
export function categoryLabel(catalog: MockCatalog, id: string) {
  const category = findCategory(catalog.categories, id);
  const audience = findCategory(catalog.categories, id.split("/")[0] ?? "");
  if (!category) return id;
  return audience && audience !== category
    ? `${audience.name} · ${category.name}`
    : category.name;
}

export function toAdminRow(
  product: MockProduct,
  catalog: MockCatalog,
): AdminProductRow {
  const [primary = ""] = product.categories;
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    status: product.status,
    price: money(product.price),
    image: coverImages(product).main ?? null,
    category: { id: primary, name: categoryLabel(catalog, primary) },
    stock: adminStock(product),
    skuCount: product.colours.length * product.sizes.length,
    updatedAt: updatedAtOf(product),
    deletable: isDeletable(product),
  };
}

// The list filters (plan 17 §1): text matches the name or the slug.
export function matchesQuery(
  product: MockProduct,
  query: Omit<AdminProductQuery, "page" | "sort">,
) {
  const needle = query.q?.toLocaleLowerCase();
  return (
    (!needle ||
      product.name.toLocaleLowerCase().includes(needle) ||
      product.slug.includes(needle)) &&
    (!query.status || product.status === query.status) &&
    (!query.category || product.categories.includes(query.category)) &&
    (!query.type || product.productType === query.type) &&
    (!query.season || product.season === query.season) &&
    (!query.fit || product.fit === query.fit) &&
    (!query.stock || adminStock(product) === query.stock)
  );
}

export function compareProducts(sort: AdminProductQuery["sort"]) {
  const desc = sort.startsWith("-") ? -1 : 1;
  const key = sort.replace("-", "");
  return (a: MockProduct, b: MockProduct) => {
    if (key === "price") return (a.price - b.price) * desc;
    if (key === "name") return a.name.localeCompare(b.name) * desc;
    return updatedAtOf(a).localeCompare(updatedAtOf(b)) * desc;
  };
}
