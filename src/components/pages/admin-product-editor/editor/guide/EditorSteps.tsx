import { Button } from "@/components/ui/button";
import { fill } from "@/lib/text/fill";
import type { EditorStepsProps } from "@/types/components/pages/admin-product-guide";

// Under a tab: on to the next one, or back (D-330).
export function EditorSteps({ tab, tabs, onGo, t }: EditorStepsProps) {
  const steps = tabs.flatMap((id) => (id === "history" ? [] : [id]));
  const at = steps.findIndex((id) => id === tab);
  const back = steps[at - 1];
  const next = steps[at + 1];
  if (at < 0) return null;
  return (
    <div className="flex flex-wrap justify-between gap-3">
      {back ? (
        <Button type="button" variant="outline" onClick={() => onGo(back)}>
          {fill(t.guide.back, { tab: t.tabs[back] })}
        </Button>
      ) : null}
      {next ? (
        <Button
          type="button"
          variant="outline"
          className="ms-auto"
          onClick={() => onGo(next)}
        >
          {fill(t.guide.next, { tab: t.tabs[next] })}
        </Button>
      ) : null}
    </div>
  );
}
