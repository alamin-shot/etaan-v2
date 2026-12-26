export type CopyTextState = {
  result: "idle" | "copied" | "failed";
  copy: (text: string) => Promise<void>;
};
