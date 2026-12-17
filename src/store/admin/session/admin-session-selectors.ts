import type { AdminSessionStore } from "@/types/store/admin";

export const selectStaff = (state: AdminSessionStore) => state.staff;

export const selectIdleSecondsLeft = (state: AdminSessionStore) =>
  state.idleSecondsLeft;

export const selectSetIdleSecondsLeft = (state: AdminSessionStore) =>
  state.setIdleSecondsLeft;

export const selectSetStaff = (state: AdminSessionStore) => state.setStaff;
