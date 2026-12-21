"use client";

import { LoginPrompt } from "@/components/shared/login-prompt";
import { Toast } from "@/components/shared/toast/Toast";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

const noop = () => undefined;

// Dev-only: a toast and the login prompt over a grey area, so a missing background would show.
export function FeedbackDemo({ more }: PreviewMoreProps) {
  return (
    <div className="flex flex-col gap-4 bg-bg-subtle p-4">
      <ul>
        <Toast
          toast={{ id: "demo", message: more.toastText }}
          closeLabel={more.closeLabel}
          onClose={noop}
        />
      </ul>
      <LoginPrompt
        title={more.promptTitle}
        text={more.promptText}
        actionLabel={more.promptAction}
        actionHref="/login"
        dismissLabel={more.promptDismiss}
        closeLabel={more.closeLabel}
        onDismiss={noop}
      />
    </div>
  );
}
