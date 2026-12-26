import type { SavedViewLink } from "@/types/components/shared/admin-workspace";
import type {
  MenuChoiceValues,
  ShortNameValues,
} from "@/types/forms/admin-list-tools";
import type { DialogFormState } from "@/types/hooks/admin-dialog";

export type ListViewsState = {
  form: DialogFormState<ShortNameValues>;
  error: string | null;
  canSave: boolean;
  views: SavedViewLink[];
  remove: (name: string) => void;
};

export type FavouriteState = {
  form: DialogFormState<ShortNameValues>;
  marked: boolean;
  /** Asks for a name, or takes the page out again. */
  toggle: () => void;
  /** Busy, or the list of favourites is full. */
  off: boolean;
};

export type MenuChoiceState = DialogFormState<MenuChoiceValues>;
