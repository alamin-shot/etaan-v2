import { Skeleton } from "@/components/ui/skeleton";

// The shape of a form page while it loads: two cards.
export function EditorSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <Skeleton className="h-72 rounded-card" />
      <Skeleton className="h-56 rounded-card" />
    </div>
  );
}
