import { Loader } from "@/components/shared/loader";
import { cn } from "@/lib/cn";
import type { ButtonContentProps } from "@/types/components/ui/button";

// Keeps the label in place while loading so the button never changes width.
export function ButtonContent({
  iconLeft,
  iconRight,
  children,
  loading = false,
  loadingLabel,
}: ButtonContentProps) {
  return (
    <>
      <span
        className={cn("inline-flex items-center gap-2", loading && "invisible")}
      >
        {iconLeft ? <span aria-hidden="true">{iconLeft}</span> : null}
        {children}
        {iconRight ? <span aria-hidden="true">{iconRight}</span> : null}
      </span>
      {loading ? (
        <Loader
          variant="inline"
          label={loadingLabel}
          className="absolute inset-0 justify-center"
        />
      ) : null}
    </>
  );
}
