import "server-only";

import { env } from "@/config/env";

// Can customers sign in? Only with CUSTOMER_SIGN_IN=true: the backend has no customer sign-in at
// launch, because there is no SMS service (D-292, D-293). Staff sign-in never depends on this.
export const customerSignInOpen = () => env.CUSTOMER_SIGN_IN === "true";
