import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { productsHref } from "@/lib/admin/products/products-href";
import { fill } from "@/lib/text/fill";
import type { ImportResultProps } from "@/types/components/pages/admin-product-tools";

// How many were added, and the lines the shop refused.
export function ImportResult({ result, t }: ImportResultProps) {
  const { created, refused } = result;
  return (
    <>
      <FormAlert tone="info">
        {fill(t.done, { count: created.length })}
      </FormAlert>
      {refused.length ? (
        <FormAlert tone="error">
          {[
            t.refused,
            ...refused.map(({ line }) =>
              fill(t.refusedLine, { line, problem: t.problems.other }),
            ),
          ].join(" ")}
        </FormAlert>
      ) : null}
      <Button
        href={productsHref({ status: "draft" })}
        prefetch={false}
        variant="outline"
        size="sm"
        className="self-start"
      >
        {t.show}
      </Button>
    </>
  );
}
