import { AcceptInviteForm } from "./AcceptInviteForm";
import { StaffAuthCard } from "@/components/shared/admin/StaffAuthCard";
import { FormAlert } from "@/components/shared/form";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";

// /admin/invite?token=…: the invited colleague chooses a password. Whether the link still works is
// only known when it is used: looking at the page tells nobody anything.
export async function AcceptInviteView({ searchParams }: StaffAuthViewProps) {
  const { token } = await searchParams;
  const [admin, t] = await Promise.all([
    getDictionary("admin"),
    getDictionary("adminStaff"),
  ]);
  return (
    <StaffAuthCard t={admin} title={t.accept.heading}>
      {typeof token === "string" && token ? (
        <AcceptInviteForm token={token} t={t} />
      ) : (
        <FormAlert tone="error">{t.accept.noToken}</FormAlert>
      )}
    </StaffAuthCard>
  );
}
