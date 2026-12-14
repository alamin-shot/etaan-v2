import { Icon } from "@/components/ui/icon";
import { ICON_SHAPES } from "@/constants/ui/icon-shapes";
import { isIconName } from "@/lib/ui/is-icon-name";

const NAMES = Object.keys(ICON_SHAPES).filter(isIconName);

export function IconPreview() {
  return (
    <ul className="grid grid-cols-4 gap-4 sm:grid-cols-6">
      {NAMES.map((name) => (
        <li key={name} className="flex flex-col items-center gap-2">
          <Icon name={name} size={24} />
          <span className="font-mono text-2xs text-fg-muted">{name}</span>
        </li>
      ))}
    </ul>
  );
}
