// Rate-limit rules (D-047). Newsletter: 5 per hour per IP, 1 per day per email (D-145), and at
// most 500 sign-ups a day across the whole site, because each one sends an email (D-215).
export const RATE_LIMITS = {
  newsletterIp: { name: "newsletter-ip", tokens: 5, window: "1 h" },
  newsletterEmail: { name: "newsletter-email", tokens: 1, window: "1 d" },
  newsletterGlobal: { name: "newsletter-global", tokens: 500, window: "1 d" },
  // Search and suggestions together, per IP (Part 6 §3.7).
  search: { name: "search", tokens: 60, window: "1 m" },
  revalidate: { name: "revalidate", tokens: 60, window: "1 m" },
  // Login: 5 tries per 15 minutes per IP + email/phone (D-090).
  login: { name: "login", tokens: 5, window: "15 m" },
  // Plan 03 §6 table (D-090): OTP send per phone + IP, OTP verify per phone, forgot password and
  // resend verification per IP, register per IP. Reset and verify-email links share one IP limit.
  otpSend: { name: "otp-send", tokens: 3, window: "10 m" },
  otpVerify: { name: "otp-verify", tokens: 5, window: "10 m" },
  emailLink: { name: "email-link", tokens: 5, window: "1 h" },
  register: { name: "register", tokens: 10, window: "1 h" },
  linkUse: { name: "link-use", tokens: 10, window: "1 h" },
} as const;
