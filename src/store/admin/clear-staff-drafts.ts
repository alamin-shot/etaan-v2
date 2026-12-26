import { CONTENT_DRAFT_KEY } from "@/constants/admin/content-draft";
import { FORM_DRAFT_KEY } from "@/constants/admin/form-draft";
import { ORDER_DRAFT_KEY } from "@/constants/admin/order-desk";

// "Log out" ends the drafts too (§13.6); an expired session keeps them. Without the stores' code.
export function clearStaffDrafts() {
  try {
    sessionStorage.removeItem(CONTENT_DRAFT_KEY);
    sessionStorage.removeItem(ORDER_DRAFT_KEY);
    sessionStorage.removeItem(FORM_DRAFT_KEY);
  } catch {
    // Storage is blocked: there are no drafts either.
  }
}
