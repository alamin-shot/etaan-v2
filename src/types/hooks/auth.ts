// useLoginPrompt (D-230): whether this prompt shows now, and its "Not now" / ✕ action.
export type LoginPromptState = { visible: boolean; dismiss: () => void };
