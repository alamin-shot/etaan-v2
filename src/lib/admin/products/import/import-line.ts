import type { ImportLine, ImportProblem } from "@/types/admin/product-import";
import type { ProductOptions } from "@/types/api/admin/products";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import { productImportRowSchema } from "@/validations/api/admin/product-import-schemas";

// A value the shop doesn't know: refused by the check, so it shows as this column's problem.
const UNKNOWN = "?";
const PROBLEMS: readonly ImportProblem[] = [
  "name",
  "description",
  "categoryId",
  "productType",
  "ageGroup",
  "fit",
  "season",
  "colours",
  "sizes",
  "price",
  "compareAtPrice",
];

// The code of what staff wrote: the code itself or its name, any case.
const codeOf = (list: readonly FilterOption[], text: string) =>
  list.find(({ value, label }) =>
    [value, label].some((one) => one.toLowerCase() === text.toLowerCase()),
  )?.value ?? UNKNOWN;

const optional = (list: readonly FilterOption[], text: string) =>
  text ? codeOf(list, text) : null;

const parts = (text: string) =>
  text
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);

const poisha = (text: string) =>
  Math.round(Number(text.replace(/[,\s৳]/g, "") || Number.NaN) * 100);

// One line of the file → a product to send, or what is wrong with it.
export function importLine(
  cells: Readonly<Record<string, string | undefined>>,
  line: number,
  options: ProductOptions,
): ImportLine {
  // Our own export puts ' before a cell a spreadsheet would run.
  const cell = (name: string) =>
    (cells[name] ?? "").trim().replace(/^'(?=[=+\-@])/, "");
  const category = codeOf(options.editorCategories, cell("category"));
  const ageGroup = optional(options.ageGroups, cell("age_group"));
  const sizeSet =
    options.ageGroups.find(({ value }) => value === ageGroup)?.sizeSet ??
    options.editorCategories.find(({ value }) => value === category)?.sizeSet;
  const known = options.sizeSets[sizeSet ?? ""] ?? [];
  const oldPrice = cell("compare_at_taka");
  const checked = productImportRowSchema.safeParse({
    line,
    name: cell("name"),
    description: cell("description"),
    categoryId: category,
    ageGroup,
    productType: codeOf(options.types, cell("type")),
    fit: optional(options.fits, cell("fit")),
    season: optional(options.seasons, cell("season")),
    colours: parts(cell("colours")).map((c) => codeOf(options.colours, c)),
    sizes: parts(cell("sizes")).map(
      (s) => known.find((one) => one.toLowerCase() === s.toLowerCase()) ?? "",
    ),
    price: poisha(cell("price_taka")),
    compareAtPrice: oldPrice ? poisha(oldPrice) : null,
  });
  const fields = new Set(checked.error?.issues.map(({ path }) => path[0]));
  const problems = PROBLEMS.filter((field) => fields.has(field));
  return {
    line,
    name: cell("name"),
    product: checked.data ?? null,
    problems: checked.success || problems.length ? problems : ["other"],
  };
}
