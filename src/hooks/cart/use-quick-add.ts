"use client";

import { useEffect, useState } from "react";

import { useAddToBag } from "./use-add-to-bag";
import { useCartActions } from "./use-cart-actions";
import { useCartStore } from "@/hooks/store/use-cart-store";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { colourSizes } from "@/lib/cart/colour-sizes";
import { selectQuickAdd } from "@/store/cart/cart-selectors";
import { selectPushToast } from "@/store/ui/ui-selectors";
import { getAvailability } from "@/services/catalog/get-availability";
import type { ColourSize } from "@/types/api/cart";
import type { QuickAddApi, QuickAddTexts } from "@/types/hooks/cart";

// Quick add (D-138): the size sheet loads the card colour's sizes; adding closes it and shows a
// toast with its photo and "View bag" instead of opening the drawer, so browsing goes on.
export function useQuickAdd(texts: QuickAddTexts): QuickAddApi {
  const target = useCartStore(selectQuickAdd);
  const { closeQuickAdd, openDrawer } = useCartActions();
  const pushToast = useUiStore(selectPushToast);
  const { adding, errorCode, limit, add } = useAddToBag(false);
  const [loaded, setLoaded] = useState<{ key: string; sizes: ColourSize[] }>();
  const [failedKey, setFailedKey] = useState<string>();
  const key = target ? `${target.slug}:${target.colour}` : "";
  useEffect(() => {
    if (!target) return;
    const controller = new AbortController();
    getAvailability(target.slug, controller.signal).then((result) => {
      if (result.ok) {
        const sizes = colourSizes(result.data, target.id, target.colour);
        setLoaded({ key, sizes });
      } else if (!result.error.isCancelled) setFailedKey(key);
    });
    return () => controller.abort();
  }, [target, key]);
  const onAdd = async (skuId: string) => {
    const line = await add(skuId);
    if (!line) return;
    closeQuickAdd();
    pushToast(texts.added, {
      action: { label: texts.viewBag, onClick: openDrawer },
      image: line.product.image,
    });
  };
  return {
    target,
    sizes: loaded?.key === key ? loaded.sizes : null,
    failed: failedKey === key,
    adding,
    errorCode,
    limit,
    onAdd: (skuId) => void onAdd(skuId),
    onClose: closeQuickAdd,
  };
}
