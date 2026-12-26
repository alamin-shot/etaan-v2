import type { QuickAddSetup } from "@/types/admin/quick-add";
import type { ProductOptions } from "@/types/api/admin/products";
import type { CalendarLabels } from "@/types/components/ui/calendar";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";
import type { EditorChoices } from "@/types/hooks/admin-product-editor";

// The editor's Basics tab.
export type ShopHref = `/p/${string}`;

export type BasicsTabProps = {
  options: ProductOptions;
  addCategory: QuickAddSetup | null;
  choices: EditorChoices;
  /** The saved product's page in the shop; none while the shop hides it. */
  shopHref: ShopHref | null;
  /** Show details, care and model (D-312). */
  withDetails: boolean;
  /** Show the date a draft goes live. */
  planned: boolean;
  t: AdminMessages;
};

export type BasicsPartProps = Omit<
  BasicsTabProps,
  "shopHref" | "withDetails" | "planned"
> & {
  /** The empty choice of an optional field. */
  none: FilterOption;
};

export type BasicsDetailsProps = Pick<BasicsPartProps, "choices" | "none"> & {
  t: AdminMessages["productEditor"];
};

export type BasicsPlaceProps = BasicsPartProps &
  Pick<BasicsTabProps, "shopHref" | "planned">;

export type PublishAtProps = {
  calendar: CalendarLabels;
  t: AdminMessages["productEditor"]["publishAt"];
};
