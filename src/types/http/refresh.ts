import type { AxiosResponse, InternalAxiosRequestConfig } from "axios";

// Replays a request that waited in the bucket (marked as retried, so it is never bucketed again).
export type ReplayRequest = (
  config: InternalAxiosRequestConfig,
) => Promise<AxiosResponse>;

// One request waiting for the refresh (§12.3): settled in FIFO order, after 20 s at the latest,
// or at once when its AbortSignal fires.
export type BucketItem = {
  config: InternalAxiosRequestConfig;
  response: AxiosResponse;
  resolve: (response: AxiosResponse) => void;
  reject: (reason: unknown) => void;
  cleanup: () => void;
};
