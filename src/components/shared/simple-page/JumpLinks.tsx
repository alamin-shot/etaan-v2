import type { JumpLinksProps } from "@/types/components/shared/simple-page";

// Links to the sections of a long page; plain anchors, so they work without JavaScript.
export function JumpLinks({ label, items }: JumpLinksProps) {
  return (
    <nav aria-label={label} className="flex flex-col gap-1">
      <p aria-hidden="true" className="text-sm font-bold">
        {label}
      </p>
      <ul className="flex flex-wrap gap-x-6">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:no-underline"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
