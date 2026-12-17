import { z } from "zod";

// The persisted admin shell preference, checked before it is used (version 1).
export const persistedAdminUiSchema = z.object({ navCollapsed: z.boolean() });
