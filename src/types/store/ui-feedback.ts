import type { LOGIN_PROMPT_IDS } from "@/constants/auth/login-prompts";
import type { ApiImage } from "@/types/api/image";

export type LoginPromptId = (typeof LOGIN_PROMPT_IDS)[number];

// The one toast list of the app (§12.7). Toasts stay until closed or the page is left.
export type ToastAction = { label: string; onClick: () => void };

/** `image` = a small photo of what the message is about (quick add, D-138). */
export type ToastExtras = {
  action?: ToastAction;
  image?: ApiImage;
  /** Closes by itself after this time; otherwise it stays until closed. */
  seconds?: number;
};

export type Toast = ToastExtras & { id: string; message: string };

// The prompt that owns this page view (D-230); `open: false` after "Not now" (still owns the view).
export type ActivePrompt = { id: LoginPromptId; open: boolean };

// Persisted slice: prompt id → dismissed at (epoch ms). Not personal data.
export type PromptDismissals = Partial<Record<LoginPromptId, number>>;

export type UiFeedbackState = {
  toasts: Toast[];
  activePrompt: ActivePrompt | null;
  promptDismissals: PromptDismissals;
};

export type UiFeedbackActions = {
  pushToast: (message: string, extras?: ToastExtras) => void;
  dismissToast: (id: string) => void;
  claimPrompt: (id: LoginPromptId) => void;
  dismissPrompt: (id: LoginPromptId, at: number) => void;
  releasePrompt: (id: LoginPromptId) => void;
};

export type PersistedUi = Pick<UiFeedbackState, "promptDismissals">;
