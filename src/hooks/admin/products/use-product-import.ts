"use client";

import { useState } from "react";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import type { ImportFile } from "@/types/admin/product-import";
import type { ProductImportResult } from "@/types/api/admin/product-tools";
import type { ImportToolProps } from "@/types/components/pages/admin-product-tools";

const reader = () => import("@/lib/admin/products/import/read-import");
const service = () => import("@/services/admin/product-tools");

// Pick a file, see what is wrong with it, then send the good lines (Idempotency-Key).
export function useProductImport({ options, t, ui }: ImportToolProps) {
  const action = useAdminAction({ problems: {}, ui });
  const [reading, setReading] = useState(false);
  const [file, setFile] = useState<ImportFile | null>(null);
  const [result, setResult] = useState<ProductImportResult | null>(null);
  const rows = (file?.lines ?? []).flatMap(({ product }) => product ?? []);
  return {
    action,
    reading,
    file,
    result,
    ready: rows.length,
    pick: async (picked: File) => {
      setReading(true);
      setResult(null);
      action.clear();
      setFile(await (await reader()).readImport(picked, options, t.errors));
      setReading(false);
    },
    send: () =>
      action.run(
        async (key) => {
          const answer = await (await service()).importProducts({ rows }, key);
          if (answer.ok) setResult(answer.data);
          return answer;
        },
        () => setFile(null),
      ),
  };
}
