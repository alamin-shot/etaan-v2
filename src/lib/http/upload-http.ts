import axios from "axios";

export const UPLOAD_TIMEOUT_MS = 120_000;

// Sends file bytes to an upload target that is the backend's own storage (D-168).
// No interceptors: a storage address must get exactly the headers the backend named.
export const uploadHttp = axios.create({ timeout: UPLOAD_TIMEOUT_MS });
