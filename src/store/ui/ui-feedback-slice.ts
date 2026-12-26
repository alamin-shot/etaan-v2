import type { UiGet, UiSet } from "@/types/store/ui";
import type {
  UiFeedbackActions,
  UiFeedbackState,
} from "@/types/store/ui-feedback";

// Toasts and login prompts of the `ui` store (§12.7, D-230).
export const uiFeedbackSlice = (
  set: UiSet,
  get: UiGet,
): UiFeedbackState & UiFeedbackActions => ({
  toasts: [],
  activePrompt: null,
  promptDismissals: {},
  pushToast: (message, extras) => {
    const id = crypto.randomUUID();
    set({ toasts: [...get().toasts, { ...extras, id, message }] });
    if (extras?.seconds)
      setTimeout(() => get().dismissToast(id), extras.seconds * 1000);
  },
  dismissToast: (id) =>
    set({ toasts: get().toasts.filter((toast) => toast.id !== id) }),
  claimPrompt: (id) => {
    if (get().activePrompt === null) set({ activePrompt: { id, open: true } });
  },
  dismissPrompt: (id, at) =>
    set({
      activePrompt: { id, open: false },
      promptDismissals: { ...get().promptDismissals, [id]: at },
    }),
  releasePrompt: (id) => {
    if (get().activePrompt?.id === id) set({ activePrompt: null });
  },
});
