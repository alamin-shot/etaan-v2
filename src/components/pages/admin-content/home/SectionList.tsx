"use client";

import { AddSection } from "./AddSection";
import { SectionFields } from "./SectionFields";
import { ListItemCard } from "@/components/shared/admin/editor";
import { CheckboxField, FormAlert } from "@/components/shared/form";
import { useSectionList } from "@/hooks/admin/content/use-section-list";
import type { SectionTexts } from "@/types/components/pages/admin-content";

// Every section with its fields; new ones go to the end.
export function SectionList(props: SectionTexts) {
  const state = useSectionList();
  const { list, sections } = state;
  const { home: t, list: texts } = props.t;
  return (
    <>
      {list.items.length ? (
        <ul className="flex flex-col gap-5">
          {list.items.map(({ id }, index) => {
            const section = sections[index];
            if (!section) return null;
            const kind = t.types[section.type];
            const path = `sections.${index}`;
            return (
              <ListItemCard
                key={id}
                name={section.title ? `${kind}: ${section.title}` : kind}
                index={index}
                list={list}
                t={texts}
              >
                <CheckboxField name={`${path}.shown`} label={t.show} />
                <SectionFields type={section.type} path={path} {...props} />
              </ListItemCard>
            );
          })}
        </ul>
      ) : (
        <p className="text-sm text-fg-muted">{t.empty}</p>
      )}
      {list.error ? <FormAlert tone="error">{list.error}</FormAlert> : null}
      <AddSection state={state} t={t} />
    </>
  );
}
