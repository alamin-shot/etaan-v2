import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import type { ProblemNoteProps } from "@/types/components/pages/checkout";

// What went wrong and, when the way on is through the bag, the button to it (§18.10).
export function ProblemNote({ problem, openBag }: ProblemNoteProps) {
  if (!problem) return null;
  return (
    <div className="flex flex-col items-start gap-3">
      <FormAlert tone="error">{problem.text}</FormAlert>
      {problem.toBag ? (
        <Button href="/cart" prefetch={false} variant="outline" size="sm">
          {openBag}
        </Button>
      ) : null}
    </div>
  );
}
