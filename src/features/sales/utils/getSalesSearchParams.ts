// UTILS
import { getPreviousSalesPeriod } from "@/features/sales/utils/getPreviousSalesPeriod";
import { getSalesPeriodRange } from "@/features/sales/utils/getSalesPeriodRange";
import { addIsoDays } from "@/utils/addIsoDays";
import { parseIsoDay } from "@/utils/parseIsoDay";
import { toIsoDay } from "@/utils/toIsoDay";

// TYPES
import type { SalesPeriod, SalesSort } from "@/features/sales/types/salesTypes";

type GetSalesSearchParamsInput = {
    page: number;
    period: SalesPeriod;
    sort: SalesSort;
};

// The query string every list of sales takes. The period is sent as two moments, because only the phone knows when its
// days start: from 00:00 of the first day until (not including) 00:00 of the day after the last. Called when the request is
// sent, so "Today" is right after midnight too. With it goes the period to compare with, for SalesComparison.
export function getSalesSearchParams({ page, period, sort }: GetSalesSearchParamsInput): URLSearchParams {
    const now = new Date();
    const { startDay, endDay } = getSalesPeriodRange(period, toIsoDay(now));
    const previousPeriod = getPreviousSalesPeriod({ startDay, endDay }, now);

    return new URLSearchParams({
        page: String(page),
        sort,
        from: parseIsoDay(startDay).toISOString(),
        to: parseIsoDay(addIsoDays(endDay, 1)).toISOString(),
        previousFrom: previousPeriod.from.toISOString(),
        previousTo: previousPeriod.to.toISOString(),
    });
}
