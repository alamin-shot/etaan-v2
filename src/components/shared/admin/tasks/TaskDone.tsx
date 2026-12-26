"use client";

import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { fill } from "@/lib/text/fill";
import type { TaskDoneProps } from "@/types/admin/tasks";

const service = () => import("@/services/admin/tasks");

// Ticks a task off, or opens it again.
export function TaskDone({ task, t, ui }: TaskDoneProps) {
  const { run, pending, error } = useAdminAction({ problems: {}, ui });
  const isDone = task.doneAt !== null;
  return (
    <>
      {error ? <FormAlert tone="error">{error}</FormAlert> : null}
      <Button
        size="sm"
        variant="outline"
        loading={pending}
        loadingLabel={ui.editor.saving}
        aria-label={fill(isDone ? t.openNamed : t.doneNamed, {
          name: task.text,
        })}
        onClick={() =>
          run(async () => (await service()).setTaskDone(task.id, !isDone))
        }
      >
        {isDone ? t.open : t.done}
      </Button>
    </>
  );
}
