import { GapList } from "./GapList";
import { Card } from "@/components/ui/card";
import type { EditorGuideProps } from "@/types/components/pages/admin-product-guide";

// Above the tabs: which fields are still empty (D-330). A saved, complete product shows nothing.
export function EditorGuide({ guide, isNew, t }: EditorGuideProps) {
  const { save, shop } = guide.gaps;
  const g = t.guide;
  if (save.length + shop.length === 0 && !isNew) return null;
  return (
    <section aria-labelledby="editor-guide">
      <Card variant="outlined" className="flex flex-col gap-4">
        <div>
          <h2 id="editor-guide" className="text-sm font-semibold">
            {save.length + shop.length === 0 ? g.ready : g.title}
          </h2>
          {save.length + shop.length === 0 ? null : (
            <p className="text-xs text-fg-muted">{g.text}</p>
          )}
        </div>
        <GapList title={g.save} fields={save} onPick={guide.jump} t={t} />
        <GapList title={g.shop} fields={shop} onPick={guide.jump} t={t} />
      </Card>
    </section>
  );
}
