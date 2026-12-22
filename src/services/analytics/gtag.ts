import type { GtagCommand } from "@/types/analytics/events";

// Google's tag reads only real `arguments` objects from this queue, so a rest array won't do.
/* eslint-disable prefer-rest-params, @typescript-eslint/no-unused-vars */
export function gtag(..._command: GtagCommand) {
  window.dataLayer ??= [];
  window.dataLayer.push(arguments);
}
