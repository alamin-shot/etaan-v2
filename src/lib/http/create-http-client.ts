import axios from "axios";

const TIMEOUT_MS = 15_000;

// One factory for every axios instance (§11.4): base URL, timeout, JSON headers.
export function createHttpClient(baseURL: string | undefined) {
  return axios.create({
    baseURL,
    timeout: TIMEOUT_MS,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    // Arrays as repeated keys: ?size=M&size=L (API-CONTRACTS "Conventions").
    paramsSerializer: { indexes: null },
    // Statuses are turned into Result values (call-data-source, client-request), never thrown.
    validateStatus: () => true,
  });
}
