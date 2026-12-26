import { TaskActions } from "./TaskActions";
import { RowLink } from "@/components/shared/admin";
import { AdminList, ListEmpty, RowCard } from "@/components/shared/admin/list";
import { ItemMenu } from "@/components/shared/admin/list/tools/ItemMenu";
import { TaskDue } from "@/components/shared/admin/tasks";
import { itemHref } from "@/lib/admin/items/item-href";
import { tasksHref } from "@/lib/admin/tasks/tasks-href";
import type { Task, TasksTableProps } from "@/types/admin/tasks";

// One row per task, the most urgent first.
export function TasksTable(props: TasksTableProps) {
  const { list, query, canEdit, actions, text, texts, admin } = props;
  const { t } = texts;
  const about = ({ about: one }: Task) => {
    const href = one && itemHref(one.kind, one.id);
    return href ? <RowLink href={href}>{one.label}</RowLink> : null;
  };
  const due = (task: Task) => <TaskDue task={task} admin={admin} t={t} />;
  const buttons = (task: Task) => (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {canEdit ? <TaskActions task={task} texts={texts} /> : null}
      <ItemMenu
        kind="tasks"
        row={{ id: task.id, name: task.text }}
        actions={actions}
        t={text}
      />
    </div>
  );
  return (
    <AdminList
      caption={t.heading}
      rows={list.items}
      rowId={(task) => task.id}
      rowName={(task) => task.text}
      columns={[
        {
          id: "text",
          header: t.text,
          cell: (task) => (
            <span className="font-medium break-words">{task.text}</span>
          ),
        },
        { id: "about", header: t.about, cell: about },
        { id: "due", header: t.due, cell: due },
        { id: "person", header: t.person, cell: (task) => task.person.name },
        { id: "by", header: t.by, cell: (task) => task.by },
        { id: "actions", header: t.actions, align: "end", cell: buttons },
      ]}
      card={(task) => (
        <RowCard
          title={<span className="font-medium">{task.text}</span>}
          details={[due(task), about(task), task.person.name]}
        >
          {buttons(task)}
        </RowCard>
      )}
      empty={<ListEmpty text={t.empty[query.view]} />}
      pages={{ ...list, hrefFor: (n) => tasksHref(query, n) }}
      t={admin.list}
    />
  );
}
