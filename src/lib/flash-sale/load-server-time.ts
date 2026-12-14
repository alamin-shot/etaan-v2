import { nextTask } from "@/lib/dom/next-task";

// Loads the HTTP code for the countdown in three short steps. In one piece it blocked a phone for
// about 160 ms on the home page (D-222).
export async function loadServerTime() {
  await import("@/lib/http/client-http");
  await nextTask();
  await import("@/validations/api/common-schemas");
  await nextTask();
  return import("@/services/content/fetch-server-time");
}
