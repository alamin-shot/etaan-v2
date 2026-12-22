import type { Features } from "@/types/config/features";

// Parts of the shop that are built but not ready for customers (plan 22 L12). `false` hides the part
// and closes its API, so nothing links to something that doesn't work. Google and Facebook sign-in
// have their own env switches (D-245).
export const features: Features = {
  // Needs a backend endpoint and the confirmation email (D-282 Q17).
  newsletter: false,
};
