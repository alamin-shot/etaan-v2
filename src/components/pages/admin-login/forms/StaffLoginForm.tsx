"use client";

import dynamic from "next/dynamic";

import { DemoAccounts } from "@/components/pages/admin-login/sections/DemoAccounts";
import {
  Form,
  FormAlert,
  PasswordField,
  TextField,
} from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useStaffLogin } from "@/hooks/admin/auth/use-staff-login";
import type { StaffLoginFormProps } from "@/types/components/pages/admin-login";

// Only a first sign-in needs the QR code, so nobody else loads it.
const EnrollStep = dynamic(() =>
  import("@/components/pages/admin-login/sections/EnrollStep").then(
    (file) => file.EnrollStep,
  ),
);

// Email + password, then "Sign in" (one message for any wrong pair, D-251).
export function StaffLoginForm({ t, twoFactorUrl, demo }: StaffLoginFormProps) {
  const { form, onSubmit, fillDemo, enroll, goOn } = useStaffLogin(
    t.login,
    twoFactorUrl,
    demo?.password ?? null,
  );
  const { isSubmitting, errors } = form.formState;
  if (enroll) {
    return <EnrollStep enroll={enroll} onNext={goOn} t={t.enroll} />;
  }
  return (
    <>
      <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
        <TextField
          name="email"
          type="email"
          label={t.login.email}
          autoComplete="username"
          required
        />
        <PasswordField
          name="password"
          label={t.login.password}
          autoComplete="current-password"
          showText={t.login.showPassword}
          hideText={t.login.hidePassword}
          required
        />
        {errors.root?.message && (
          <FormAlert tone="error">{errors.root.message}</FormAlert>
        )}
        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          loadingLabel={t.login.signingIn}
        >
          {t.login.signIn}
        </Button>
      </Form>
      {demo && <DemoAccounts t={t} demo={demo} onUse={fillDemo} />}
    </>
  );
}
