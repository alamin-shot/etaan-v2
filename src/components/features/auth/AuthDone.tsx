import { Button } from "@/components/ui/button";
import type { AuthDoneProps } from "@/types/components/features/auth";

// The end of a flow that needs no more input; announced politely when it appears.
export function AuthDone({ title, text, action }: AuthDoneProps) {
  return (
    <section role="status" className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-fg-muted">{text}</p>
      {action && (
        <Button href={action.href} className="self-start">
          {action.label}
        </Button>
      )}
    </section>
  );
}
