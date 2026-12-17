import type { AuthCardProps } from "@/types/components/features/auth";

// Frame of the auth pages: a narrow centred column with the h1 (all of them are noindex, §3.7).
export function AuthCard({ title, children }: AuthCardProps) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-gutter pt-8 pb-section">
      <h1 className="text-2xl font-bold caps">{title}</h1>
      {children}
    </div>
  );
}
