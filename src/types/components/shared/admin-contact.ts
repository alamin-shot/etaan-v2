import type { AdminMessages } from "@/types/forms/admin";

export type ContactButtonsProps = {
  name: string;
  /** As stored: +8801… */
  phone: string;
  t: AdminMessages["contactButtons"];
};
