import axios from "axios";

const TIMEOUT_MS = 120_000;

// Sends file bytes to an upload target (the backend's storage, or our BFF with the mock, D-168).
// No interceptors: a storage address must get exactly the headers the backend named.
export const uploadHttp = axios.create({ timeout: TIMEOUT_MS });
