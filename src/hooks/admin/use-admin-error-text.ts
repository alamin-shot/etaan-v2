"use client";

import admin from "@/messages/en/admin.json";

// Text of the admin error boundary (a client file: it cannot load the dictionary on the server).
export function useAdminErrorText() {
  return { title: admin.errors.errorHeading, text: admin.errors.errorText };
}
