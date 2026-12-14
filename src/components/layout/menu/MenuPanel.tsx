"use client";

import { Drawer } from "@/components/ui/drawer";
import { Tabs } from "@/components/ui/tabs";
import { useCloseOnLinkClick } from "@/hooks/navigation/use-close-on-link-click";
import { useSiteMenu } from "@/hooks/navigation/use-site-menu";
import type { MenuPanelProps } from "@/types/components/layout/navigation";

// The ☰ menu (teach-back §3, §17.4, D-208): full screen from the left on phones, full-width panel from
// the top on desktop. Audience tabs switch the link lists; Esc, focus and scroll lock come from Drawer.
export function MenuPanel({
  title,
  closeLabel,
  audiencesLabel,
  items,
  children,
}: MenuPanelProps) {
  const { open, closeMenu, audience, selectAudience } = useSiteMenu();
  useCloseOnLinkClick(open, closeMenu);

  return (
    <Drawer
      open={open}
      onClose={closeMenu}
      title={title}
      closeLabel={closeLabel}
      side="nav"
      closePosition="start"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8 md:px-gutter">
        {items.length > 0 ? (
          <Tabs
            label={audiencesLabel}
            items={items}
            value={audience}
            onChange={selectAudience}
          />
        ) : null}
        {children}
      </div>
    </Drawer>
  );
}
