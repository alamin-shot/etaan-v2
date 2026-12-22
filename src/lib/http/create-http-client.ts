import axios from "axios";
import type { AxiosAdapter } from "axios";

const TIMEOUT_MS = 15_000;

// One factory for every axios instance (§11.4): timeout, JSON headers. The server's instances have
// the backend's base URL; the browser's have a Server Function adapter (D-297).
export function createHttpClient(
  baseURL: string | undefined,
  adapter?: AxiosAdapter,
) {
  return axios.create({
    baseURL,
    ...(adapter && { adapter }),
    timeout: TIMEOUT_MS,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    // Arrays as repeated keys: ?size=M&size=L (API-CONTRACTS "Conventions").
    paramsSerializer: { indexes: null },
    // Statuses are turned into Result values (call-data-source, client-request), never thrown.
    validateStatus: () => true,
  });
}
