import { ModulePage } from "./ModulePage";
import { TabLinks } from "@/components/ui/tabs";
import type { ModuleTabsProps } from "@/types/components/shared/admin-page";

// The frame of a part with several pages: heading, tabs, then the page's content.
export function ModuleTabs<T extends string>({
  label,
  items,
  value,
  children,
  ...page
}: ModuleTabsProps<T>) {
  return (
    <ModulePage {...page}>
      <TabLinks label={label} items={items} value={value} />
      {children}
    </ModulePage>
  );
}
