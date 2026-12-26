// UTILS
import { addIsoDays } from "@/utils/addIsoDays";
import { getIsoDayCount } from "@/utils/getIsoDayCount";

// TYPES
import type { DayRange } from "@/components/ui/custom-components/date-range-picker/dateRangePickerTypes";
import type { DailySalesTotal } from "@/features/sales/types/salesTypes";

// Every day of the period, oldest first: Rust only sends the days that have sales, the others are added with 0.
export function fillDailySalesTotals(days: DailySalesTotal[], { startDay, endDay }: DayRange): DailySalesTotal[] {
    const totalsByDay = new Map(days.map((dailyTotal) => [dailyTotal.day, dailyTotal]));

    return Array.from({ length: getIsoDayCount(startDay, endDay) }, (_day, index) => {
        const day = addIsoDays(startDay, index);

        return totalsByDay.get(day) ?? { day, total: 0, totalAmount: 0 };
    });
}
