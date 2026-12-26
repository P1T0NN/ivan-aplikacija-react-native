// EXPO IMPORTS
import { getCalendars } from "expo-localization";

// LIBRARIES
import { Result } from "neverthrow";

// CONFIG
import { DEFAULT_ORGANIZATION_TIME_ZONE, ORGANIZATION_TIME_ZONES } from "@/features/organizations/config";

// TYPES
import type { OrganizationTimeZone } from "@/features/organizations/types/organizationsTypes";

const WEEKS_IN_A_YEAR = 52;
const WEEK_IN_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * The time zone "Create organization" starts with: the phone's own when it can be picked, otherwise a listed one whose
 * clock shows the same time all year (a phone in Zagreb gets Belgrade), otherwise the default.
 */
export function getPhoneOrganizationTimeZone(): OrganizationTimeZone {
    // null only on the web, which the app doesn't run on.
    const phoneTimeZone = getCalendars()[0].timeZone;
    if (phoneTimeZone === null) return DEFAULT_ORGANIZATION_TIME_ZONE;

    const listedTimeZone = ORGANIZATION_TIME_ZONES.find((timeZone) => timeZone === phoneTimeZone);
    if (listedTimeZone !== undefined) return listedTimeZone;

    // Intl throws for a name it doesn't know, and phones may still use old ones.
    return Result.fromThrowable(findTimeZoneWithSameClock)(phoneTimeZone).unwrapOr(DEFAULT_ORGANIZATION_TIME_ZONE);
}

// One on the same continent ("Europe/…") goes first. Of several, the last (most eastern) one.
function findTimeZoneWithSameClock(phoneTimeZone: string): OrganizationTimeZone {
    // Every week of the coming year, because countries change their clocks on different dates, or not at all.
    const now = Date.now();
    const weeks = Array.from({ length: WEEKS_IN_A_YEAR }, (_, week) => now + week * WEEK_IN_MS);

    const phoneFormatter = getClockFormatter(phoneTimeZone);
    const phoneClockTimes = weeks.map((week) => phoneFormatter.format(week));

    const sameClockTimeZones = ORGANIZATION_TIME_ZONES.filter((timeZone) => {
        const formatter = getClockFormatter(timeZone);

        return weeks.every((week, index) => formatter.format(week) === phoneClockTimes[index]);
    });

    const phoneContinent = phoneTimeZone.split("/")[0];
    const sameContinentTimeZones = sameClockTimeZones.filter((timeZone) => timeZone.startsWith(`${phoneContinent}/`));

    return sameContinentTimeZones.at(-1) ?? sameClockTimeZones.at(-1) ?? DEFAULT_ORGANIZATION_TIME_ZONE;
}

// The date and time a clock in that time zone shows. Only compared, never shown to the user.
function getClockFormatter(timeZone: string) {
    return new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
    });
}
