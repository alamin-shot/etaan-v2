import { BannerFields } from "./BannerFields";
import { RailFields } from "./RailFields";
import { OrderedList } from "@/components/shared/admin/editor";
import { ImageField } from "@/components/shared/admin/media";
import { TextField } from "@/components/shared/form";
import { CONTENT_LIMITS as MAX } from "@/constants/admin/content";
import { emptyTab, emptyTile } from "@/lib/admin/content/home-empty";
import type { SectionByTypeProps } from "@/types/components/pages/admin-content";

// The fields of one section, by its kind.
export function SectionFields({ type, ...props }: SectionByTypeProps) {
  const { path, t, photos } = props;
  const f = t.home.fields;
  if (type === "promoBanner") return <BannerFields {...props} />;
  const title = (
    <TextField
      name={`${path}.title`}
      label={f.title}
      maxLength={MAX.title}
      required
    />
  );
  if (type === "heroBanner") {
    return (
      <>
        {title}
        <TextField
          name={`${path}.ctaLabel`}
          label={f.cta}
          maxLength={MAX.label}
          required
        />
        <BannerFields {...props} />
      </>
    );
  }
  if (type === "productRail") {
    return (
      <>
        {title}
        <RailFields {...props} path={`${path}.query`} />
        <TextField
          name={`${path}.viewAllHref`}
          label={f.viewAll}
          hint={f.hrefHint}
          required
        />
      </>
    );
  }
  return (
    <>
      {title}
      {type === "tileGrid" ? (
        <OrderedList
          name={`${path}.tiles`}
          itemName={f.tile}
          max={MAX.tiles}
          add={f.addTile}
          empty={emptyTile}
          t={t.list}
        >
          {(tile) => (
            <>
              <TextField name={`${tile}.title`} label={f.title} required />
              <TextField
                name={`${tile}.href`}
                label={f.href}
                hint={f.hrefHint}
                required
              />
              <ImageField name={`${tile}.image`} label={f.picture} t={photos} />
            </>
          )}
        </OrderedList>
      ) : (
        <OrderedList
          name={`${path}.tabs`}
          itemName={f.tab}
          max={MAX.tabs}
          add={f.addTab}
          empty={emptyTab}
          t={t.list}
        >
          {(tab) => (
            <>
              <TextField name={`${tab}.label`} label={f.tabLabel} required />
              <RailFields {...props} path={`${tab}.query`} />
            </>
          )}
        </OrderedList>
      )}
    </>
  );
}
