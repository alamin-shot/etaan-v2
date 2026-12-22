import { useCodeSentStoreBase } from "@/store/auth/code-sent-store";

// For event handlers (§10.7b). Each call first reads what this tab saved before a reload.
const load = () => {
  void useCodeSentStoreBase.persist.rehydrate();
  return useCodeSentStoreBase.getState();
};

export const rememberCodeSent = (key: string, seconds: number) =>
  load().remember(key, Date.now() + seconds * 1000, Date.now());

/** Seconds until a new code may be asked for; 0 = none was just sent. */
export const codeSentWait = (key: string) =>
  Math.max(0, Math.ceil(((load().waits[key] ?? 0) - Date.now()) / 1000));

export const forgetCodeSent = (key: string) => load().forget(key);

export const forgetAllCodesSent = () => load().forgetAll();
