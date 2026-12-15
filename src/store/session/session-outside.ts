import { useSessionStoreBase } from "@/store/session/session-store";

// For code outside React (the refresh bucket, §10.7b): getState() only through these.
export const markRefreshing = () =>
  useSessionStoreBase.getState().startRefresh();

export const markActive = () => useSessionStoreBase.getState().endRefresh();

export const markExpired = () => {
  if (useSessionStoreBase.getState().status !== "expired") {
    useSessionStoreBase.getState().expire();
  }
};

export const isSessionExpired = () =>
  useSessionStoreBase.getState().status === "expired";
