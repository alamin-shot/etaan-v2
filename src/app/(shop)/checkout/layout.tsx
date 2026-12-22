import { CheckoutStoreProvider } from "@/store/provider/CheckoutStoreProvider";

// The three checkout screens share one store, so "Place order" keeps its key between them (L8).
export default function CheckoutLayout({ children }: LayoutProps<"/checkout">) {
  return <CheckoutStoreProvider>{children}</CheckoutStoreProvider>;
}
