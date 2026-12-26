"use client";

import { useStore } from "zustand";

import { formDraftStore } from "@/store/admin/form-draft/form-draft-store";
import type { FormDraftStore } from "@/types/store/form-draft";

export const useFormDraftStore = <T>(selector: (state: FormDraftStore) => T) =>
  useStore(formDraftStore, selector);
