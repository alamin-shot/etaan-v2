import type { Collection } from "@/types/api/admin/product-tools";
import type { CollectionFormValues } from "@/types/forms/admin-product-tools";

export const EMPTY_COLLECTION: CollectionFormValues = {
  name: "",
  active: true,
  products: [],
};

export const toPicked = (
  products: Collection["products"],
): CollectionFormValues["products"] =>
  products.map((product) => ({
    productId: product.id,
    name: product.name,
    price: product.price.amount,
    image: product.image?.src ?? null,
  }));

export const toCollectionForm = ({
  name,
  active,
  products,
}: Collection): CollectionFormValues => ({
  name,
  active,
  products: toPicked(products),
});

export const toCollectionWrite = ({
  name,
  active,
  products,
}: CollectionFormValues) => ({
  name,
  active,
  productIds: products.map(({ productId }) => productId),
});
