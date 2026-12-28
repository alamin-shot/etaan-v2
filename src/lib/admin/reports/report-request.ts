import type { DataSourceRequest } from "@/types/data-source/request";
import type { ReportPeriod } from "@/types/api/admin/reports";

// The backend call of a report. A chosen product counts more than a category.
export const reportRequest = ({
  kind,
  from,
  to,
  category,
  product,
}: ReportPeriod): Required<Pick<DataSourceRequest, "path" | "query">> => ({
  path: `/admin/reports/${kind}`,
  query: {
    from,
    to,
    ...(product
      ? { productId: product }
      : category && { categoryId: category }),
  },
});
