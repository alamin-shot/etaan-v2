import { Skeleton } from "@/components/ui/skeleton";

// The editor's shape while the category loads: title, two cards.
export function CategoryEditorSkeleton() {
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      <Skeleton className="h-18 w-full max-w-md rounded-card" />
      <Skeleton className="h-96 rounded-card" />
      <Skeleton className="h-56 rounded-card" />
    </div>
  );
}
