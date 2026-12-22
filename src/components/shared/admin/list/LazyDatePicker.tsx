"use client";

import dynamic from "next/dynamic";

// The calendar's code loads only with a list that filters by date.
export const LazyDatePicker = dynamic(() =>
  import("@/components/ui/date-picker").then((module) => module.DatePicker),
);
