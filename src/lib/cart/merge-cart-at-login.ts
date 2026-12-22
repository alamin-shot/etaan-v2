import { settleSoon } from "@/lib/http/settle-soon";

// D-076: joins this device's bag with the customer's right after sign-in. Signing in never waits
// long for it or fails because of it: if it does not finish, the device keeps its items and the
// next sign-in brings them along.
export async function mergeCartAtLogin() {
  await settleSoon(
    import("@/services/cart/cart").then((service) => service.mergeCart()),
  );
}
