import { Button } from "@/components/ui/button";
import { roleName } from "@/lib/admin/roles/role-name";
import { fill } from "@/lib/text/fill";
import type { DemoAccountsProps } from "@/types/components/pages/admin-login";

// "Use Owner", "Use Viewer"…: fills the sign-in form with a demo account (mocks only, D-250).
export function DemoAccounts({ t, demo, onUse }: DemoAccountsProps) {
  return (
    <section
      aria-labelledby="demo-accounts"
      className="flex flex-col gap-3 rounded-control border border-dashed border-border p-4"
    >
      <h2 id="demo-accounts" className="text-sm font-semibold">
        {t.demo.title}
      </h2>
      <ul className="flex flex-wrap gap-2">
        {demo.accounts.map((account) => (
          <li key={account.email}>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onUse(account.email)}
            >
              {fill(t.demo.use, { role: roleName(account, t.roles) })}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
