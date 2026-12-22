import { settleSoon } from "@/lib/http/settle-soon";

const SUCCESS_PAGE = /^\/order\/([a-zA-Z0-9_-]+)\/success/;

// D-230, D-232: right after sign-in, guest orders with the customer's verified phone join the
// account, and so does the order whose page they sign in from or return to.
export async function claimOrdersAtLogin(page: string) {
  const orderId = SUCCESS_PAGE.exec(page)?.[1];
  await settleSoon(
    import("@/services/orders/claim-orders").then((service) =>
      service.claimOrders(orderId),
    ),
  );
}
