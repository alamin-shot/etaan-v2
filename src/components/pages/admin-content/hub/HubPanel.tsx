import Link from "next/link";

import { Panel } from "@/components/shared/admin";
import { Icon } from "@/components/ui/icon";
import type { HubPanelProps } from "@/types/components/pages/admin-content-hub";

// One group of editors: a row for each, the whole row is the link; ⋯ beside it.
export function HubPanel({ id, title, action, items }: HubPanelProps) {
  return (
    <Panel id={id} title={title} action={action}>
      <ul className="divide-y divide-border">
        {items.map(({ href, label, text, menu }) => (
          <li key={href} className="flex items-center">
            <Link
              href={href}
              prefetch={false}
              className="flex min-h-12 min-w-0 flex-1 items-center gap-3 px-5 py-3 text-sm outline-offset-[-2px] outline-focus hover:bg-bg-subtle focus-visible:outline-2"
            >
              <span className="min-w-0 flex-1">
                <span className="block font-medium break-words">{label}</span>
                {text ? (
                  <span className="block text-xs text-fg-muted">{text}</span>
                ) : null}
              </span>
              <Icon name="chevron-right" size={20} />
            </Link>
            {menu}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
