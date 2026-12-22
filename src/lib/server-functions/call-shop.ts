"use server";

import { runServerCall } from "@/lib/server-functions/run-server-call";
import { SHOP_ROUTES } from "@/lib/server-functions/routes/shop-routes";
import type {
  ServerAnswer,
  ServerCall,
} from "@/types/server-functions/server-call";

// The shop's only door from the browser to our server (D-297).
export async function callShop(call: ServerCall): Promise<ServerAnswer> {
  return runServerCall(call, SHOP_ROUTES);
}
