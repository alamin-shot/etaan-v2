import { MessageForm } from "./MessageForm";
import { MessagesList } from "./MessagesList";
import { ItemProblems } from "@/components/shared/admin/list/tools/ItemProblems";
import { allowedActions } from "@/lib/admin/items/item-permission";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { messageListSchema } from "@/validations/api/admin/message-schemas";

export async function MessagesData() {
  const [{ permissions }, admin, { messages: t }, { items: text }, result] =
    await Promise.all([
      requirePermission("settings.view", "/admin/settings/messages"),
      getDictionary("admin"),
      getDictionary("adminWork"),
      getDictionary("adminTools"),
      staffData({ method: "GET", path: "/admin/messages" }, messageListSchema),
    ]);
  const { items } = pageData(result, "Messages");
  const canEdit = permissions.includes("settings.edit");
  const ui = uiText(admin);
  return (
    <>
      <p className="text-sm text-fg-muted">{t.hint}</p>
      {canEdit ? (
        <div>
          <MessageForm message={null} t={t} ui={ui} />
        </div>
      ) : null}
      <ItemProblems t={text} />
      <MessagesList
        items={items}
        actions={
          isModuleOn("listTools") ? allowedActions("messages", permissions) : []
        }
        {...{ canEdit, text, t, ui }}
      />
    </>
  );
}
