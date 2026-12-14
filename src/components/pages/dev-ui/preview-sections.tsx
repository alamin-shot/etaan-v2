import {
  DialogDemos,
  MenuDemos,
  QuantityDemo,
} from "@/components/pages/dev-ui/demos";
import {
  BadgePreview,
  ButtonPreview,
  CardPreview,
  ChoicesPreview,
  ColorsPreview,
  IconButtonPreview,
  IconPreview,
  LoaderPreview,
  PriceTagPreview,
  SkeletonPreview,
  SwatchPreview,
  TextFieldsPreview,
  TypePreview,
} from "@/components/pages/dev-ui/sections";
import { previewSectionsMore } from "@/components/pages/dev-ui/preview-sections-more";
import type {
  PreviewDemoProps,
  PreviewSectionEntry,
} from "@/types/components/pages/dev-ui";

// Every section of the preview page, in build order; ids are also used by the axe scan.
export function previewSections({
  copy,
  locale,
}: PreviewDemoProps): PreviewSectionEntry[] {
  return [
    { id: "colors", title: "Colours", content: <ColorsPreview /> },
    { id: "type", title: "Typography", content: <TypePreview copy={copy} /> },
    { id: "icon", title: "Icon", content: <IconPreview /> },
    { id: "loader", title: "Loader", content: <LoaderPreview copy={copy} /> },
    { id: "skeleton", title: "Skeleton", content: <SkeletonPreview /> },
    { id: "badge", title: "Badge", content: <BadgePreview copy={copy} /> },
    { id: "card", title: "Card", content: <CardPreview copy={copy} /> },
    {
      id: "price-tag",
      title: "PriceTag",
      content: <PriceTagPreview copy={copy} locale={locale} />,
    },
    { id: "button", title: "Button", content: <ButtonPreview copy={copy} /> },
    {
      id: "icon-button",
      title: "IconButton",
      content: <IconButtonPreview copy={copy} />,
    },
    {
      id: "text-fields",
      title: "Input · Textarea",
      content: <TextFieldsPreview copy={copy} />,
    },
    {
      id: "choices",
      title: "Checkbox · Radio · Switch",
      content: <ChoicesPreview copy={copy} />,
    },
    { id: "swatch", title: "Swatch", content: <SwatchPreview copy={copy} /> },
    {
      id: "quantity",
      title: "QuantityStepper",
      content: <QuantityDemo copy={copy} />,
    },
    {
      id: "dialogs",
      title: "Modal · Drawer",
      content: <DialogDemos copy={copy} />,
    },
    {
      id: "menus",
      title: "Select · Dropdown · Popover · Tooltip",
      content: <MenuDemos copy={copy} />,
    },
    ...previewSectionsMore(locale),
  ];
}
