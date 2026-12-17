import type { MockStaffRecord } from "@/types/mocks/admin";

// Demo staff for mocks only (D-167, D-250). Every password is DEMO_STAFF_PASSWORD; only its
// scrypt hash is kept here, one random salt per account.
export const MOCK_STAFF: readonly MockStaffRecord[] = [
  {
    id: "stf_owner",
    name: "Nadia Rahman",
    email: "owner@staff.test",
    role: "owner",
    salt: "c8713978236baf6475627fd365bdfc93",
    hash: "adfaa1269a27a269649aa461e92d594f03579d5388c36e05ffae0c83e26baa7c",
  },
  {
    id: "stf_admin",
    name: "Tanvir Hasan",
    email: "admin@staff.test",
    role: "admin",
    salt: "83d7c3397c81e4c0342f1ae62ab550e4",
    hash: "0147826f5460372719ff38a7f71ad3f62b770f1d77c22d18ccc28dcdd86453a3",
  },
  {
    id: "stf_catalog",
    name: "Farhana Akter",
    email: "catalog@staff.test",
    role: "catalogManager",
    salt: "6515ce6e2c84ffb0e2d73a4bb097f7c3",
    hash: "21c2c69e13a9d1842853cd5b3bf8a7ef8f68e5086d7a35722abe1474d5f8a7b7",
  },
  {
    id: "stf_orders",
    name: "Rakib Chowdhury",
    email: "orders@staff.test",
    role: "orderManager",
    salt: "909f48f7974df2c5b87a617b8c4d44b4",
    hash: "40169b0591b008736695c158a2cd963e8e6136377cda2cf61186eec4c36bcfbf",
  },
  {
    id: "stf_support",
    name: "Sadia Islam",
    email: "support@staff.test",
    role: "support",
    salt: "8ea567a1fc3b90957a4a239177ad57c8",
    hash: "f5f254e80cababcd1f542b937f645230e2d64186b774427b9a3602a1c1386854",
  },
  {
    id: "stf_content",
    name: "Imran Kabir",
    email: "content@staff.test",
    role: "contentEditor",
    salt: "deeef8ea8743c9426c8c9cacb81c0c6e",
    hash: "a54f6e29ee177e36c4c71b099ec0c2fa5d3514aaa95600328917644bec8e54b0",
  },
  {
    id: "stf_viewer",
    name: "Mitu Sultana",
    email: "viewer@staff.test",
    role: "viewer",
    salt: "c1e2ec5512068f8ca8cc32f255874ca2",
    hash: "53887476191ccc5a431623f4f3ecab017a92b9aad64ed07fda50d230970d4559",
  },
];

// Shown on the demo panel (mocks only, never in production, D-250).
export const DEMO_STAFF_PASSWORD = "Staff-demo-2026";

// Used when MOCK_TOTP_CODE is not set, so the demo still works locally.
export const DEFAULT_MOCK_TOTP = "246810";
