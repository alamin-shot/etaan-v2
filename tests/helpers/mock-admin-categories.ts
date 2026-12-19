// Shared steps for the category mock tests (L3, D-268).
import { dataOf, staffSignIn } from "./mock-admin";
import { adminCall } from "./mock-admin-editor";
import { testRouter } from "./mock-router";

export type Row = {
  id: string;
  scope: string;
  deletable: boolean;
  hidden: boolean;
};
export type Detail = Row & {
  version: number;
  formerPaths: string[];
  slug: string;
};

export const token = async (email = "catalog@staff.test") =>
  (await staffSignIn(email)).tokens.accessToken;
export const text = { description: "", seoTitle: "", seoDescription: "" };
let n = 0;
export const create = async (t: string, slug = `linen-${(n += 1)}`) =>
  adminCall("POST", "/admin/categories", t, {
    ...text,
    parentId: "men/topwear",
    name: "Linen",
    slug,
    sizeSet: "men-tops",
  });
export const menuLinks = async () => {
  const res = await testRouter({ method: "GET", path: "/content/navigation" });
  const nav = dataOf<{
    audiences: { id: string; columns: { links: { href: string }[] }[] }[];
  }>(res.body);
  return nav.audiences.find((a) => a.id === "men")?.columns[0]?.links ?? [];
};
