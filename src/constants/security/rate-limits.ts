// Rate-limit rules (D-047). Newsletter: 5 per hour per IP, 1 per day per email (D-145), and at
// most 500 sign-ups a day across the whole site, because each one sends an email (D-215).
export const RATE_LIMITS = {
  newsletterIp: { name: "newsletter-ip", tokens: 5, window: "1 h" },
  newsletterEmail: { name: "newsletter-email", tokens: 1, window: "1 d" },
  newsletterGlobal: { name: "newsletter-global", tokens: 500, window: "1 d" },
  // Search and suggestions together, per IP (Part 6 §3.7).
  search: { name: "search", tokens: 60, window: "1 m" },
  // Sign-in codes (D-090, D-240): send per phone/email + IP, verify per phone/email. The
  // site-wide caps per channel come from env (otp-global-limits).
  otpSend: { name: "otp-send", tokens: 3, window: "10 m" },
  otpVerify: { name: "otp-verify", tokens: 5, window: "10 m" },
  // Account changes that send nothing (name), per IP.
  accountWrite: { name: "account-write", tokens: 20, window: "1 m" },
  // Google/Facebook start + callback together, per IP (approved, D-244).
  oauth: { name: "oauth", tokens: 20, window: "10 m" },
  // Staff sign-in (D-250 Q6): per account, per IP and site-wide; plus the D-121 delay (backend).
  staffLoginAccount: { name: "staff-login-account", tokens: 5, window: "15 m" },
  staffLoginIp: { name: "staff-login-ip", tokens: 20, window: "1 h" },
  staffLoginGlobal: { name: "staff-login-global", tokens: 200, window: "1 h" },
  // Setting the first staff password from an invitation link, per IP (plan 24 E).
  staffInviteIp: { name: "staff-invite-ip", tokens: 10, window: "1 h" },
  // Changing the own staff password: guessing the current one stays slow (plan 25 N).
  staffPassword: { name: "staff-password", tokens: 5, window: "15 m" },
  // Admin catalogue writes (bulk actions, later saves), per staff member (D-260).
  adminCatalogWrite: { name: "admin-catalog-write", tokens: 60, window: "1 m" },
  // Photo uploads: 3 calls a photo, up to 48 photos on one product (L1, D-264).
  adminMediaUpload: { name: "admin-media-upload", tokens: 200, window: "1 m" },
  // A banner's video goes in pieces of 3 MB, one after the other (D-344).
  adminVideoUpload: { name: "admin-video-upload", tokens: 300, window: "1 m" },
  // Cart changes (L5, D-280): per IP and per cart (§14.6).
  cartWriteIp: { name: "cart-write-ip", tokens: 60, window: "1 m" },
  cartWriteCart: { name: "cart-write-cart", tokens: 30, window: "1 m" },
  // Discount codes tried in the bag, per IP (plan 24 G): nobody may guess codes.
  discountCodeIp: { name: "discount-code-ip", tokens: 20, window: "1 h" },
  // Checkout (D-282 Q4): phones share IPs, so the IP limits are wide and the ones per bag strict.
  // Per phone (3 cash-on-delivery orders a day) and per account: the backend counts.
  checkoutStartIp: { name: "checkout-start-ip", tokens: 30, window: "1 h" },
  checkoutStartCart: {
    name: "checkout-start-cart",
    tokens: 10,
    window: "10 m",
  },
  checkoutWriteIp: { name: "checkout-write-ip", tokens: 60, window: "1 m" },
  checkoutWriteCart: { name: "checkout-write-cart", tokens: 30, window: "1 m" },
  placeOrderIp: { name: "place-order-ip", tokens: 60, window: "1 h" },
  // Tracking without an account (D-282): a guess at an order number must not pay off.
  orderTrackIp: { name: "order-track-ip", tokens: 10, window: "10 m" },
  orderTrackOrder: { name: "order-track-order", tokens: 5, window: "10 m" },
  orderClaimIp: { name: "order-claim-ip", tokens: 20, window: "10 m" },
  // Order changes per staff member (plan 22 §4.8).
  adminOrderWrite: { name: "admin-order-write", tokens: 60, window: "1 m" },
  // Working out a total while staff type (plan 25 J).
  adminOrderQuote: { name: "admin-order-quote", tokens: 120, window: "1 m" },
  placeOrderCart: { name: "place-order-cart", tokens: 5, window: "1 m" },
} as const;
