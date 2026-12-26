import type {
  AdminProductDetail,
  ProductOptions,
} from "@/types/api/admin/products";
import type {
  Collection,
  CollectionList,
  CollectionQuery,
  ProductImportResult,
} from "@/types/api/admin/product-tools";
import type { ListTools } from "@/types/admin/list-tools";
import type { ImportFile } from "@/types/admin/product-import";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type {
  ItemViewProps,
  SearchViewProps,
} from "@/types/components/shared/admin-page";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  CollectionFormValues,
  ProductToolsText,
} from "@/types/forms/admin-product-tools";

export type ImportText = ProductToolsText["import"];

export type ImportToolProps = {
  options: ProductOptions;
  t: ImportText;
  ui: AdminUiText;
};

export type ImportGuideProps = { t: ImportText["guide"] };

export type ImportResultProps = { result: ProductImportResult; t: ImportText };

export type ImportTableProps = { file: ImportFile; t: ImportText };

export type ProductLabelsViewProps = ItemViewProps & SearchViewProps;

export type ProductLabelProps = {
  product: Pick<AdminProductDetail, "name" | "price">;
  options: string;
  code: string;
  store: string;
};

export type CollectionsTableProps = {
  list: CollectionList;
  query: CollectionQuery;
  tools: ListTools | null;
  admin: AdminMessages;
  t: ProductToolsText["collections"];
};

export type CollectionStatusProps = {
  active: boolean;
  t: ProductToolsText["collections"];
};

export type CollectionEditorViewProps = Partial<ItemViewProps>;

export type CollectionFormProps = {
  /** null: a new one. */
  saved: Pick<Collection, "id" | "version"> | null;
  initial: CollectionFormValues;
  canSave: boolean;
  picker: AdminMessages["picker"];
  t: ProductToolsText["collections"];
  ui: AdminUiText;
};

export type DeleteCollectionProps = {
  id: string;
  t: ProductToolsText["collections"];
  ui: AdminUiText;
};
