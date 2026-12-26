import { AdminBrand } from "@/components/layout/admin/AdminBrand";
import { Card } from "@/components/ui/card";
import type { StaffAuthCardProps } from "@/types/components/pages/admin-login";

// The sign-in card (plan 20): brand on top, the page's h1, then the step's content.
export function StaffAuthCard({ t, title, children }: StaffAuthCardProps) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-8">
      <Card
        variant="outlined"
        padding="none"
        className="admin-page-enter flex flex-col gap-6 p-6 shadow-lg sm:p-8"
      >
        <AdminBrand t={t} centered />
        <h1 className="text-2xl font-bold">{title}</h1>
        {children}
      </Card>
    </div>
  );
}
