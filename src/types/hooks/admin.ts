import type { UseFormReturn } from "react-hook-form";
import type { StaffEnroll } from "@/types/api/admin/auth";

import type { OverviewRange } from "@/types/admin/overview";
import type {
  OverviewRangeValues,
  StaffCodeValues,
  StaffLoginValues,
} from "@/types/forms/admin";

export type StaffLoginState = {
  /** A first sign-in: what to add to the authenticator app. */
  enroll: StaffEnroll | null;
  /** On to the code page. */
  goOn: () => void;
  form: UseFormReturn<StaffLoginValues>;
  onSubmit: (values: StaffLoginValues) => Promise<void>;
  /** Demo panel (mocks only): fills the form with a demo account. */
  fillDemo: (email: string) => void;
};

export type TwoFactorState = {
  form: UseFormReturn<StaffCodeValues>;
  onSubmit: (values: StaffCodeValues) => Promise<void>;
  /** True once the sign-in must start again (too many codes, or too slow). */
  ended: boolean;
};

export type OverviewRangeState = {
  form: UseFormReturn<OverviewRangeValues>;
  custom: boolean;
  active: OverviewRange;
  choose: (range: OverviewRange) => void;
  apply: (range: OverviewRangeValues) => void;
};
