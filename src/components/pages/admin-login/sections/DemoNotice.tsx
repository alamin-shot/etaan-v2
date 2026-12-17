import { fill } from "@/lib/text/fill";
import type { DemoNoticeProps } from "@/types/components/pages/admin-login";

// Demo panel heading and the shared password and code (mocks only, D-250 Q8).
export function DemoNotice({ t, demo }: DemoNoticeProps) {
  return (
    <p className="text-sm text-fg-muted">
      {fill(t.demo.intro, { password: demo.password, code: demo.code ?? "" })}
    </p>
  );
}
