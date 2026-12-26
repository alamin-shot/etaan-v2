"use client";

import { useStore } from "zustand";

import { contentDraftStore } from "@/store/admin/content-draft/content-draft-store";
import type { ContentDraftStore } from "@/types/store/content-draft";

export const useContentDraftStore = <T>(
  selector: (state: ContentDraftStore) => T,
) => useStore(contentDraftStore, selector);
