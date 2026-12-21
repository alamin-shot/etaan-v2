import type { ChildrenProps } from "@/types/components/ui/shared";

// Mounted again on every console page, so each page slides in once (plan 20); CSS only.
export default function ConsoleTemplate({ children }: ChildrenProps) {
  return <div className="admin-page-enter">{children}</div>;
}
