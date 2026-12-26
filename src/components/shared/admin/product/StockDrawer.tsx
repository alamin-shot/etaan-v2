"use client";

import { SkuGrid } from "@/components/shared/admin/product/SkuGrid";
import { Form, FormAlert } from "@/components/shared/form";
import { Loader } from "@/components/shared/loader";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { useQuickStock } from "@/hooks/admin/stock/use-quick-stock";
import { fill } from "@/lib/text/fill";
import type { StockDrawerProps } from "@/types/components/pages/admin-stock";

// One product's stock per colour and size, loaded when it opens (so the numbers are of now).
export function StockDrawer({
  product,
  colours,
  open,
  onClose,
  t,
}: StockDrawerProps) {
  const stock = useQuickStock({ id: product.id, colours, onClose, t });
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={fill(t.title, { name: product.name })}
      closeLabel={t.ui.confirm.cancel}
      className="md:max-w-2xl"
    >
      {stock.error ? (
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <FormAlert tone="error">{stock.error}</FormAlert>
          <Button size="sm" variant="outline" onClick={stock.load}>
            {t.retry}
          </Button>
        </div>
      ) : null}
      {stock.grid ? (
        <Form
          form={stock.form}
          onSubmit={stock.onSubmit}
          className="flex flex-col gap-4"
        >
          <SkuGrid {...stock.grid} productId={product.id} t={t} />
          <Button
            type="submit"
            loading={stock.saving}
            loadingLabel={t.ui.editor.saving}
          >
            {t.save}
          </Button>
        </Form>
      ) : stock.error ? null : (
        <Loader variant="section" label={t.loading} />
      )}
    </Drawer>
  );
}
