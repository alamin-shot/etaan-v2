import type { MockUserRecord } from "@/types/mocks/auth";

// Demo accounts for local runs and the preview demo (D-226). No passwords (D-240): sign in with
// the code shown in /demo/mailbox. Emails use the reserved example.com domain.
export const DEMO_USERS: MockUserRecord[] = [
  {
    id: "u_demo_email",
    firstName: "Demo",
    lastName: "Customer",
    email: "demo@example.com",
    phone: null,
    emailVerified: true,
    phoneVerified: false,
    providers: [],
    createdAt: "2026-12-01T10:00:00+06:00",
  },
  // Created by a phone code (D-091): no name yet ("complete your profile").
  {
    id: "u_demo_phone",
    firstName: "",
    lastName: "",
    email: null,
    phone: "+8801711000001",
    emailVerified: false,
    phoneVerified: true,
    providers: [],
    createdAt: "2026-12-01T10:00:00+06:00",
  },
];
