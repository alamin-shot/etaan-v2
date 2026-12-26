import type { ReactNode } from "react";

import type { AdminMessages } from "@/types/forms/admin";
import type { DemoStaffAccounts, StaffEnroll } from "@/types/api/admin/auth";
import type { StaffLoginState } from "@/types/hooks/admin";

export type StaffAuthViewProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export type StaffAuthCardProps = {
  t: AdminMessages;
  title: string;
  children: ReactNode;
};

export type StaffLoginFormProps = {
  t: AdminMessages;
  twoFactorUrl: string;
  demo: DemoStaffAccounts | null;
};

export type EnrollStepProps = {
  enroll: StaffEnroll;
  onNext: () => void;
  t: AdminMessages["enroll"];
};

export type DemoAccountsProps = {
  t: AdminMessages;
  demo: DemoStaffAccounts;
  onUse: StaffLoginState["fillDemo"];
};

export type TwoFactorFormProps = {
  t: AdminMessages;
  returnTo: string;
};

export type DemoNoticeProps = Omit<DemoAccountsProps, "onUse">;
