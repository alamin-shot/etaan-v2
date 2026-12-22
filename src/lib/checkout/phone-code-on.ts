import "server-only";

import { customerSignInOpen } from "@/lib/auth/customer-sign-in-open";

// Do we expect a code for cash on delivery? The backend decides; this sets the text and the mock. Not at launch: there is no SMS service
// (D-292, D-300). It comes back together with customer sign-in (CUSTOMER_SIGN_IN=true).
export const phoneCodeOn = customerSignInOpen;
