import { Skeleton } from "@/components/ui/skeleton";

// The editor's shape while the product loads: title, tabs, form.
export function EditorSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <Skeleton className="h-18 w-full max-w-md rounded-card" />
      <Skeleton className="h-11 rounded-control" />
      <Skeleton className="h-96 rounded-card" />
    </div>
  );
}
