// EXPO IMPORTS
import { getCalendars } from "expo-localization";

// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { fillDailySalesTotals } from "@/features/sales/utils/fillDailySalesTotals";
import { getSalesPeriodRange } from "@/features/sales/utils/getSalesPeriodRange";
import { addIsoDays } from "@/utils/addIsoDays";
import { parseIsoDay } from "@/utils/parseIsoDay";
import { toIsoDay } from "@/utils/toIsoDay";

// TYPES
import type {
    DailySalesTotal,
    FetchDailySalesTotalsInput,
    FetchDailySalesTotalsResponse,
} from "@/features/sales/types/salesTypes";

/**
 * What was sold on each day of the period, oldest first, for a chart. Every day is in it, also those without sales.
 * Rust gets the phone's time zone, because only the phone knows when its days start.
 * Everyone may read their own (`userId`); everyone's, or someone else's, needs view_member_sales (the owner always has it).
 * Otherwise Rust answers 403; 404 if either of them isn't a member (anymore), 422 if it doesn't know the time zone.
 * Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchDailySalesTotalsQuery(
    organizationId: string,
    { period, userId }: FetchDailySalesTotalsInput,
): Promise<DailySalesTotal[]> {
    const dayRange = getSalesPeriodRange(period, toIsoDay(new Date()));

    const searchParams = new URLSearchParams({
        from: parseIsoDay(dayRange.startDay).toISOString(),
        to: parseIsoDay(addIsoDays(dayRange.endDay, 1)).toISOString(),
        // null only on the web, which the app doesn't run on.
        timeZone: getCalendars()[0].timeZone ?? "UTC",
    });

    if (userId !== undefined) searchParams.set("userId", userId);

    return rustApiFetch<FetchDailySalesTotalsResponse>(
        `${RUST_API_ROUTE_PATHS.sales.fetchDailySalesTotals(organizationId)}?${searchParams}`,
    ).match(
        ({ days }) => fillDailySalesTotals(days, dayRange),
        throwAppError({
            403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
            404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
        }),
    );
}
