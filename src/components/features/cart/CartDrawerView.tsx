import { CartEmpty } from "./CartEmpty";
import { CartLineList } from "./CartLineList";
import { CartSummary } from "./CartSummary";
import { Loader } from "@/components/shared/loader";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import type { CartDrawerViewProps } from "@/types/components/features/cart";

// The bag drawer (D-280): lines, subtotal, "View bag" and Checkout. Following a link closes it.
export function CartDrawerView(props: CartDrawerViewProps) {
  const { open, onClose, cart, failed, labels } = props;
  const filled = cart !== null && cart.lines.length > 0;
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={labels.yourBag}
      closeLabel={labels.close}
      footer={
        filled ? (
          <CartSummary cart={cart} labels={labels}>
            <Button
              href="/cart"
              prefetch={false}
              variant="secondary"
              fullWidth
              onClick={onClose}
            >
              {labels.viewBag}
            </Button>
          </CartSummary>
        ) : undefined
      }
    >
      {filled ? (
        <CartLineList cart={cart} labels={labels} onNavigate={onClose} />
      ) : cart ? (
        <CartEmpty labels={labels} onClose={onClose} />
      ) : failed ? (
        <p className="p-4 text-sm text-danger">{labels.loadFailed}</p>
      ) : (
        <Loader variant="section" />
      )}
    </Drawer>
  );
}
