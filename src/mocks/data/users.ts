import type { DemoUser } from "@/types/mocks/auth";

// Demo accounts for local runs and the preview demo (D-226). Mock data only: these passwords are
// public test values, hashed when seeded. Emails use the reserved example.com domain.
export const DEMO_PASSWORD = "etaan-demo-2026";

export const DEMO_USERS: DemoUser[] = [
  {
    id: "u_demo_email",
    firstName: "Demo",
    lastName: "Customer",
    email: "demo@example.com",
    phone: null,
    emailVerified: true,
    phoneVerified: false,
    password: DEMO_PASSWORD,
    acceptedTermsAt: "2026-12-01T10:00:00+06:00",
    createdAt: "2026-12-01T10:00:00+06:00",
  },
  {
    id: "u_demo_unverified",
    firstName: "Unverified",
    lastName: "Customer",
    email: "unverified@example.com",
    phone: null,
    emailVerified: false,
    phoneVerified: false,
    password: DEMO_PASSWORD,
    acceptedTermsAt: "2026-12-01T10:00:00+06:00",
    createdAt: "2026-12-01T10:00:00+06:00",
  },
  // Created by phone OTP (D-091): no password and no name yet ("complete your profile").
  {
    id: "u_demo_phone",
    firstName: "",
    lastName: "",
    email: null,
    phone: "+8801711000001",
    emailVerified: false,
    phoneVerified: true,
    password: null,
    acceptedTermsAt: null,
    createdAt: "2026-12-01T10:00:00+06:00",
  },
];
