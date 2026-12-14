import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";

export function TextFieldsPreview({ copy }: PreviewSectionContentProps) {
  return (
    <>
      <PreviewRow label="Input: default · hint · error · prefix · disabled">
        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Input label={copy.name} autoComplete="name" />
          <Input
            label={copy.phone}
            hint={copy.phoneHint}
            prefix="+88"
            inputMode="tel"
          />
          <Input
            label={copy.phone}
            error={copy.phoneError}
            defaultValue="0171"
          />
          <Input label={copy.search} disabled defaultValue="T-shirt" />
        </div>
      </PreviewRow>
      <PreviewRow label="Input size sm · md · lg">
        <div className="grid w-full gap-4 sm:grid-cols-3">
          <Input label="sm" size="sm" />
          <Input label="md" />
          <Input label="lg" size="lg" />
        </div>
      </PreviewRow>
      <PreviewRow label="Textarea">
        <Textarea
          label={copy.note2}
          rows={3}
          maxLength={200}
          className="w-full"
        />
      </PreviewRow>
    </>
  );
}
