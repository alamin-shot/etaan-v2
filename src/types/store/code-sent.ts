// "A code was just sent" (D-289): marker → when a new code may be asked for (epoch ms).
export type CodeSentState = { waits: Record<string, number> };

export type CodeSentActions = {
  remember: (key: string, until: number, now: number) => void;
  forget: (key: string) => void;
  forgetAll: () => void;
};

export type CodeSentStore = CodeSentState & CodeSentActions;
