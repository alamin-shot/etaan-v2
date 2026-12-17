import { Suspense } from "react";

import { StaffConsole } from "@/components/layout/admin/StaffConsole";
import { Loader } from "@/components/shared/loader";

// Console pages: the staff check and the shell, all dynamic per request (plan 16 §2).
export default function ConsoleLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<Loader variant="fullscreen" />}>
      <StaffConsole>{children}</StaffConsole>
    </Suspense>
  );
}
