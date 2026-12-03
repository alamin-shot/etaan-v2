import { z } from "zod";

const adminHost = z.string().min(1).parse(process.env.ADMIN_HOST);

export function hostnameOf(value: string) {
  return value.split(":")[0]?.toLowerCase() ?? "";
}

export const adminHostname = hostnameOf(adminHost);

export function isAdminHost(hostHeader: string | null) {
  return hostHeader !== null && hostnameOf(hostHeader) === adminHostname;
}
