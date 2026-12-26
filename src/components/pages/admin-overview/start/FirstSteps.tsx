import { cookies } from "next/headers";

import { HideSteps } from "./HideSteps";
import { Panel, RowLink } from "@/components/shared/admin";
import { Badge } from "@/components/ui/badge";
import { ADMIN_START_COOKIE } from "@/constants/admin/cookie-names";
import { firstSteps } from "@/lib/admin/first-steps";
import { requireStaff } from "@/lib/admin/require-staff";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// What a new shop still needs, for those who may change it; gone when all is done or hidden.
export async function FirstSteps() {
  const { permissions } = await requireStaff("/admin");
  if (!permissions.includes("settings.edit")) return null;
  if ((await cookies()).get(ADMIN_START_COOKIE)?.value === "off") return null;
  const [{ start: t }, steps] = await Promise.all([
    getDictionary("adminTools"),
    firstSteps(),
  ]);
  if (steps.every(({ done }) => done)) return null;
  return (
    <Panel
      id="first-steps"
      title={t.heading}
      description={t.hint}
      action={<HideSteps label={t.hide} />}
    >
      <ul className="divide-y divide-border px-5">
        {steps.map(({ id, href, done }) => (
          <li key={id} className="flex items-center gap-3 py-3 text-sm">
            <span className="me-auto">
              {done ? (
                t.steps[id]
              ) : (
                <RowLink href={href}>{t.steps[id]}</RowLink>
              )}
            </span>
            <Badge variant={done ? "pill-success" : "pill-warning"}>
              {done ? t.done : t.open}
            </Badge>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
