"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadAnnouncementFormSchema } from "@/lib/admin/form-loaders/content";
import { toSitePath } from "@/lib/content/to-site-path";
import type { AdminAnnouncement } from "@/types/api/admin/content";
import type { AnnouncementFormProps } from "@/types/components/pages/admin-content";

const service = () => import("@/services/admin/content");

const toForm = ({ messages, href }: AdminAnnouncement) => ({
  messages: messages.map((text) => ({ text })),
  href: href ?? "",
});

// The messages in order, and one link for all of them.
export const useAnnouncementForm = ({ saved, t, ui }: AnnouncementFormProps) =>
  useAdminEditor({
    initial: toForm(saved),
    version: saved.version,
    loadSchema: loadAnnouncementFormSchema,
    messages: t.errors,
    save: async ({ messages, href }, { version }) =>
      (await service()).saveAnnouncement({
        version,
        messages: messages.map(({ text }) => text),
        href: href ? toSitePath(href) : null,
      }),
    toForm,
    problems: {},
    ui,
  });
