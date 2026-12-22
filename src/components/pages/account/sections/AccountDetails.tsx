import { NameRow } from "@/components/pages/account/rows/NameRow";
import { ContactRow } from "@/components/pages/account/rows/ContactRow";
import { LogoutButton } from "@/components/pages/account/sections/LogoutButton";
import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth/require-user";
import type { AccountTextProps } from "@/types/components/pages/account";

// The per-request part of /account (plan 14 §4): the server checks the session (requireUser)
// and renders the customer's details; "complete your profile" while the name is missing (D-091).
export async function AccountDetails({ t }: AccountTextProps) {
  const user = await requireUser("/account");
  return (
    <div className="flex flex-col gap-6">
      {!user.profileComplete && (
        <FormAlert tone="info">{t.profilePrompt}</FormAlert>
      )}
      <div className="flex flex-col">
        <NameRow t={t} user={user} />
        <ContactRow
          t={t}
          channel="sms"
          value={user.phone}
          verified={user.phoneVerified}
        />
        <ContactRow
          t={t}
          channel="email"
          value={user.email}
          verified={user.emailVerified}
        />
      </div>
      <Button href="/account/orders" prefetch={false} className="self-start">
        {t.myOrders}
      </Button>
      <LogoutButton t={t} />
    </div>
  );
}
