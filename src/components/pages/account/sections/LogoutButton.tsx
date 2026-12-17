"use client";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/account/use-logout";
import type { AccountTextProps } from "@/types/components/pages/account";

// "Log out" (D-247): signs out everywhere in this browser, then the home page.
export function LogoutButton({ t }: AccountTextProps) {
  const logOut = useLogout();
  return (
    <Button
      variant="outline"
      className="self-start"
      onClick={() => void logOut()}
    >
      {t.logOut}
    </Button>
  );
}
