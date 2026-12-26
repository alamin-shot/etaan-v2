import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import {
  adminOrderQuerySchema,
  basicOrderQuerySchema,
} from "@/validations/api/admin/order-query-schemas";
import type { AdminOrderQuery } from "@/types/api/admin/orders";
import type { RawSearchParams } from "@/types/params/listing";

// The filters of the URL; the order desk's own ones only while the backend knows them.
export const orderQuery = (params: RawSearchParams): AdminOrderQuery =>
  parseListParams(
    isModuleOn("orderDesk") ? adminOrderQuerySchema : basicOrderQuerySchema,
    params,
  );
