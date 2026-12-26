import type { NavPath } from "@/types/api/content";

// A path on this site ("/faq"), not another host ("//…").
export const isSitePath = (href: string): href is NavPath =>
  href.startsWith("/") && !href.startsWith("//");
