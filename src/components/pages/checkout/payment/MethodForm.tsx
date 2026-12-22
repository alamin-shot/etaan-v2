import { ProblemNote } from "@/components/pages/checkout/sections/ProblemNote";
import { Form, RadioGroupField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { fill } from "@/lib/text/fill";
import type { MethodFormProps } from "@/types/components/pages/checkout";

// The payment methods as cards. One today; online methods join the list after launch (D-282 Q6).
export function MethodForm({ api, phone, t }: MethodFormProps) {
  return (
    <Form
      form={api.form}
      onSubmit={api.onSubmit}
      className="flex flex-col gap-4"
    >
      <RadioGroupField
        name="method"
        legend={t.paymentLegend}
        variant="cards"
        options={[{ value: "cod", label: t.cod, description: t.codHint }]}
      />
      <p className="text-sm text-fg-muted">{fill(t.codPhoneNote, { phone })}</p>
      <ProblemNote problem={api.problem} openBag={t.openBag} />
      <Button
        type="submit"
        size="lg"
        fullWidth
        loading={api.saving}
        loadingLabel={t.saving}
      >
        {t.toReview}
      </Button>
    </Form>
  );
}
