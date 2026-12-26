import type { z } from "zod";

import type {
  courierListSchema,
  courierSchema,
  courierUpdateSchema,
  courierWriteSchema,
  parcelListSchema,
  parcelQuerySchema,
} from "@/validations/api/admin/courier-schemas";
import type {
  unfinishedListSchema,
  unfinishedQuerySchema,
  unfinishedResultSchema,
  unfinishedSchema,
} from "@/validations/api/admin/unfinished-schemas";

export type Courier = z.infer<typeof courierSchema>;
export type CourierList = z.infer<typeof courierListSchema>;
export type CourierWrite = z.infer<typeof courierWriteSchema>;
export type CourierUpdate = z.infer<typeof courierUpdateSchema>;
export type ParcelQuery = z.infer<typeof parcelQuerySchema>;
export type ParcelList = z.infer<typeof parcelListSchema>;
export type Parcel = ParcelList["items"][number];
export type UnfinishedQuery = z.infer<typeof unfinishedQuerySchema>;
export type UnfinishedList = z.infer<typeof unfinishedListSchema>;
export type Unfinished = z.infer<typeof unfinishedSchema>;
export type UnfinishedResult = z.infer<typeof unfinishedResultSchema>;
