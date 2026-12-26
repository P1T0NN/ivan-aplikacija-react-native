// DATA
import { SALES_PERIOD_PRESET_OPTIONS } from "@/features/sales/data/salesOptionsData";

// UTILS
import { addIsoDays } from "@/utils/addIsoDays";

// TYPES
import type { DayRange } from "@/components/ui/custom-components/date-range-picker/dateRangePickerTypes";
import type { SalesPeriod } from "@/features/sales/types/salesTypes";

// The days a period covers: "7d" is today and the 6 days before it, a custom one is what was picked.
// `today` comes from toIsoDay(new Date()).
export function getSalesPeriodRange(period: SalesPeriod, today: string): DayRange {
    if (typeof period !== "string") return period;

    const days = SALES_PERIOD_PRESET_OPTIONS.find((option) => option.value === period)?.days ?? 1;

    return { startDay: addIsoDays(today, 1 - days), endDay: today };
}
