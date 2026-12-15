import { useUiStoreBase } from "@/store/ui/ui-store";
import type { LoginPromptId } from "@/types/store/ui-feedback";

// For code outside a selector (§10.7b): reload the persisted prompt dismissals after mount.
export const rehydratePromptDismissals = () =>
  useUiStoreBase.persist.rehydrate();

export const promptDismissedAt = (id: LoginPromptId) =>
  useUiStoreBase.getState().promptDismissals[id] ?? null;

export const pushToastOutside = (message: string) =>
  useUiStoreBase.getState().pushToast(message);
