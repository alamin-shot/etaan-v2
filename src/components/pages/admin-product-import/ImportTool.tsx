"use client";

import { ImportResult } from "./ImportResult";
import { ImportTable } from "./ImportTable";
import { PhotoDropZone } from "@/components/shared/admin/media/PhotoDropZone";
import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import {
  CSV_INPUT_TYPES,
  IMPORT_LIMITS,
} from "@/constants/admin/product-tools";
import { useProductImport } from "@/hooks/admin/products/use-product-import";
import { fill } from "@/lib/text/fill";
import type { ImportToolProps } from "@/types/components/pages/admin-product-tools";

// The file, its check line by line, and the button that sends the good lines.
export function ImportTool(props: ImportToolProps) {
  const { t, ui } = props;
  const { action, reading, file, result, ready, pick, send } =
    useProductImport(props);
  return (
    <div className="flex flex-col gap-5">
      <PhotoDropZone
        label={t.pick}
        hint={fill(t.pickHint, { rows: IMPORT_LIMITS.rows })}
        accept={CSV_INPUT_TYPES}
        icon="clipboard"
        disabled={reading || action.pending}
        single
        onPick={([picked]) => {
          if (picked) void pick(picked);
        }}
      />
      <div role="status" className="flex flex-col gap-3">
        {reading ? <p className="text-sm">{t.reading}</p> : null}
        {result ? <ImportResult result={result} t={t} /> : null}
      </div>
      {file?.error ? <FormAlert tone="error">{file.error}</FormAlert> : null}
      {file && !file.error ? (
        <>
          <ImportTable file={file} t={t} />
          {action.error ? (
            <FormAlert tone="error">{action.error}</FormAlert>
          ) : null}
          <Button
            type="button"
            disabled={ready === 0}
            loading={action.pending}
            loadingLabel={ui.editor.saving}
            onClick={send}
            className="self-start"
          >
            {fill(t.submit, { count: ready })}
          </Button>
        </>
      ) : null}
    </div>
  );
}
