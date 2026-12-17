// Rate-limit rules (D-047). Newsletter: 5 per hour per IP, 1 per day per email (D-145), and at
// most 500 sign-ups a day across the whole site, because each one sends an email (D-215).
export const RATE_LIMITS = {
  newsletterIp: { name: "newsletter-ip", tokens: 5, window: "1 h" },
  newsletterEmail: { name: "newsletter-email", tokens: 1, window: "1 d" },
  newsletterGlobal: { name: "newsletter-global", tokens: 500, window: "1 d" },
  // Search and suggestions together, per IP (Part 6 §3.7).
  search: { name: "search", tokens: 60, window: "1 m" },
  revalidate: { name: "revalidate", tokens: 60, window: "1 m" },
  // Sign-in codes (D-090, D-240): send per phone/email + IP, verify per phone/email. The
  // site-wide caps per channel come from env (otp-global-limits).
  otpSend: { name: "otp-send", tokens: 3, window: "10 m" },
  otpVerify: { name: "otp-verify", tokens: 5, window: "10 m" },
  // Google/Facebook start + callback together, per IP (batch 7, for review).
  oauth: { name: "oauth", tokens: 20, window: "10 m" },
} as const;
