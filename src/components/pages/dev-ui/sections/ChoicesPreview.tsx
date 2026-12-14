import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup } from "@/components/ui/radio";
import { Switch } from "@/components/ui/switch";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";

export function ChoicesPreview({ copy }: PreviewSectionContentProps) {
  const zones = [
    { value: "dhaka", label: copy.insideDhaka, description: copy.days },
    { value: "outside", label: copy.outsideDhaka, disabled: true },
  ];
  return (
    <>
      <PreviewRow label="Checkbox · checked · error · disabled">
        <div className="flex flex-col">
          <Checkbox label={copy.subscribe} description={copy.subscribeHint} />
          <Checkbox label={copy.subscribe} defaultChecked />
          <Checkbox label={copy.terms} error={copy.phoneError} />
          <Checkbox label={copy.terms} disabled />
        </div>
      </PreviewRow>
      <PreviewRow label='RadioGroup variant="default" · "cards"'>
        <div className="grid w-full gap-6 sm:grid-cols-2">
          <RadioGroup name="zone-a" legend={copy.delivery} options={zones} />
          <RadioGroup
            name="zone-b"
            legend={copy.delivery}
            options={zones}
            variant="cards"
          />
        </div>
      </PreviewRow>
      <PreviewRow label="Switch · on">
        <div className="flex w-full max-w-xs flex-col">
          <Switch label={copy.darkTheme} />
          <Switch label={copy.darkTheme} defaultChecked />
        </div>
      </PreviewRow>
    </>
  );
}
