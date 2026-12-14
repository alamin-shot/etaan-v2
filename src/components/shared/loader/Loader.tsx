import {
  loaderDotClasses,
  loaderDotDelays,
  loaderGapClasses,
  loaderWrapperClasses,
} from "./loader-classes";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { cn } from "@/lib/cn";
import type { LoaderProps } from "@/types/components/ui/loader";

// The ONLY loader (§6): pure CSS, no hooks, safe in server and client components.
export function Loader({
  variant = "section",
  label = "Loading",
  className,
}: LoaderProps) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn(loaderWrapperClasses[variant], className)}
    >
      <span
        aria-hidden="true"
        className={cn("flex", loaderGapClasses[variant])}
      >
        {loaderDotDelays.map((delay) => (
          <span
            key={delay}
            className={cn(
              "animate-loader-dot motion-reduce:animate-none",
              loaderDotClasses[variant],
              delay,
            )}
          />
        ))}
      </span>
      <VisuallyHidden>{label}</VisuallyHidden>
    </span>
  );
}
