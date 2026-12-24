import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import type { SaveAlertsProps } from "@/types/components/pages/admin-product-variants";

// Why a save stopped: a newer copy (with Reload) or any other error. "Saved" shows in the save bar.
export function SaveAlerts({ save, errors, reloadLabel }: SaveAlertsProps) {
  return (
    <>
      {save.stale ? (
        <div className="flex flex-wrap items-center gap-3">
          <FormAlert tone="error">{save.stale}</FormAlert>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={save.reload}
          >
            {reloadLabel}
          </Button>
        </div>
      ) : null}
      {errors.map((message) =>
        message ? (
          <FormAlert key={message} tone="error">
            {message}
          </FormAlert>
        ) : null,
      )}
    </>
  );
}
