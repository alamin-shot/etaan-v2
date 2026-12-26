import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { PercentForAllProps } from "@/types/components/pages/admin-flash-sale";

// One percent for every product; each price can still be changed afterwards.
export function PercentForAll({ list, t }: PercentForAllProps) {
  const { items: i } = t.sales;
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Input
        label={i.percent}
        value={list.percent}
        onChange={(event) => list.setPercent(event.target.value)}
        inputMode="numeric"
        autoComplete="off"
        maxLength={2}
        suffix="%"
        className="w-48"
      />
      <Button
        type="button"
        variant="outline"
        disabled={!list.canApply}
        onClick={list.applyPercent}
      >
        {i.apply}
      </Button>
    </div>
  );
}
