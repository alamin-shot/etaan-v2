import { DrawerTrigger } from "./DrawerTrigger";
import { InfoDrawer } from "./InfoDrawer";
import { Icon } from "@/components/ui/icon";
import type { InfoDrawerProps } from "@/types/components/pages/product";

// "+ Title" row that opens its panel (reference §17.7).
export function InfoRow(props: InfoDrawerProps) {
  return (
    <li className="border-b border-border">
      <DrawerTrigger
        drawer={props.drawer}
        className="flex min-h-12 w-full items-center gap-3 text-left text-sm font-medium caps"
      >
        <Icon name="plus" size={16} />
        {props.title}
      </DrawerTrigger>
      <InfoDrawer {...props} />
    </li>
  );
}
