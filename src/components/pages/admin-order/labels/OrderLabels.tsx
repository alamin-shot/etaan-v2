import { OrderLabelsForm } from "./OrderLabelsForm";
import { Facts, Panel } from "@/components/shared/admin";
import { OrderTags } from "@/components/shared/admin/orders/OrderTags";
import { choiceName } from "@/lib/admin/lists/choice-name";
import { orderTags } from "@/lib/admin/lists/fixed-choices";
import { optionsWith } from "@/lib/admin/lists/options-with";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assigneeListSchema } from "@/validations/api/admin/order-follow-schemas";
import type { OrderLabelsProps } from "@/types/components/pages/admin-order-panels";

// Where the order came from, its labels and who handles it.
export async function OrderLabels({ order, canEdit, admin }: OrderLabelsProps) {
  const [t, staff] = await Promise.all([
    getDictionary("adminOrderDesk"),
    canEdit
      ? staffData(
          { method: "GET", path: "/admin/orders/assignees" },
          assigneeListSchema,
        )
      : null,
  ]);
  const choices = await orderTags(t);
  const { id, version, source = "web", tags = [], assignee } = order;
  const names = tags.map((tag) => choiceName(choices, tag));
  return (
    <Panel id="order-labels" title={t.labels.heading}>
      <div className="flex flex-col items-start gap-4 p-5">
        <Facts
          className="w-full"
          items={[
            { label: t.source.label, value: t.source[source] },
            {
              label: t.tag.label,
              value: names.length ? (
                <span className="flex justify-end">
                  <OrderTags tags={names} />
                </span>
              ) : (
                t.labels.none
              ),
            },
            {
              label: t.labels.assignee,
              value: assignee?.name ?? t.labels.nobody,
            },
          ]}
        />
        {staff?.ok ? (
          <OrderLabelsForm
            order={{ id, version, tags, assignee }}
            staff={staff.data.items.map(({ id: value, name: label }) => ({
              value,
              label,
            }))}
            tags={optionsWith(choices, tags)}
            t={t}
            ui={uiText(admin)}
          />
        ) : null}
      </div>
    </Panel>
  );
}
