import { addDays } from "@/lib/date/iso-date";
import { hash } from "@/mocks/helpers/hash";
import type { DatePeriod } from "@/types/admin/overview";

// Stable fake numbers per calendar day (plan 16 §6): the same day always gives the same numbers.
// Money is integer poisha (D-029).
export function dayStats(date: string) {
  const orders = 20 + (hash(`orders|${date}`) % 41);
  const aov = (1800 + (hash(`aov|${date}`) % 1401)) * 100;
  const returns = Math.round((orders * (2 + (hash(`ret|${date}`) % 5))) / 100);
  return { orders, sales: orders * aov, returns };
}

export function periodDates({ from, to }: DatePeriod) {
  const dates: string[] = [];
  for (let date = from; date <= to; date = addDays(date, 1)) dates.push(date);
  return dates;
}

// Totals for a period; COD to collect = about a third of it, still unpaid.
export function periodTotals(period: DatePeriod) {
  const totals = { orders: 0, sales: 0, returns: 0 };
  for (const date of periodDates(period)) {
    const day = dayStats(date);
    totals.orders += day.orders;
    totals.sales += day.sales;
    totals.returns += day.returns;
  }
  const aov = totals.orders ? Math.round(totals.sales / totals.orders) : 0;
  const returnRate = totals.orders
    ? Math.round((totals.returns / totals.orders) * 1000) / 10
    : 0;
  return {
    ...totals,
    aov,
    returnRate,
    codDue: Math.round(totals.sales * 0.35),
    codOrders: Math.round(totals.orders * 0.35),
  };
}
