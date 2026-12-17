"use client";

import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { authErrorText } from "@/lib/auth/auth-error-text";
import { loadEmailOnlySchema } from "@/lib/auth/schema-loaders";
import type { Result } from "@/types/api/result";
import type { AuthMessages, EmailOnlyValues } from "@/types/forms/auth";
import type { EmailActionState } from "@/types/hooks/auth";

// "Enter your email" forms that always get the same answer (forgot password, resend confirmation):
// success shows the done text (formState.isSubmitSuccessful); errors go under the form.
export function useEmailActionForm(
  t: AuthMessages,
  send: (email: string) => Promise<Result<undefined>>,
): EmailActionState<EmailOnlyValues> {
  const resolver = useLazyZodResolver(loadEmailOnlySchema, t);
  const form = useForm<EmailOnlyValues>({
    resolver,
    defaultValues: { email: "" },
  });
  const { isSubmitSuccessful, errors } = form.formState;
  return {
    form,
    done: isSubmitSuccessful && !errors.root,
    onSubmit: async ({ email }) => {
      const result = await send(email);
      if (!result.ok) {
        form.setError("root", { message: authErrorText(result.error, t) });
      }
    },
  };
}
