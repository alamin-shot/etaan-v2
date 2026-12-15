import type { z } from "zod";

import type { serverEnvObject } from "@/config/env-schema";

// Parsed server env fields, before the rules between them run (env-rules.ts).
export type ServerEnvInput = z.output<typeof serverEnvObject>;
