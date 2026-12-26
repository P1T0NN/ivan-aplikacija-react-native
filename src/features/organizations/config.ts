// The currencies an organization can record its sales in, the same as Rust's OrganizationCurrency.
export const ORGANIZATION_CURRENCIES = ["USD", "EUR"] as const;

// What the "Create organization" form starts with.
export const DEFAULT_ORGANIZATION_CURRENCY = "USD";

// The time zones an organization can pick, from west to east. Only the main ones, so the list stays short: a city that is
// missing uses one with the same clock (Zagreb and Vienna are the same as Belgrade). The list is only here: Rust accepts
// every time zone that exists. Never remove one that an organization already uses: Settings shows its label, which is in
// en.json, under OrganizationsData.
export const ORGANIZATION_TIME_ZONES = [
    // America
    "Pacific/Honolulu",
    "America/Anchorage",
    "America/Los_Angeles",
    "America/Denver",
    "America/Chicago",
    "America/Mexico_City",
    "America/New_York",
    "America/Bogota",
    "America/Halifax",
    "America/Sao_Paulo",
    "America/Argentina/Buenos_Aires",
    // Europe
    "Europe/London",
    "Europe/Lisbon",
    "Europe/Madrid",
    "Europe/Paris",
    "Europe/Rome",
    "Europe/Berlin",
    "Europe/Belgrade",
    "Europe/Athens",
    "Europe/Istanbul",
    "Europe/Moscow",
    // Africa
    "Africa/Lagos",
    "Africa/Johannesburg",
    "Africa/Cairo",
    "Africa/Nairobi",
    // Asia
    "Asia/Riyadh",
    "Asia/Dubai",
    "Asia/Karachi",
    "Asia/Kolkata",
    "Asia/Dhaka",
    "Asia/Bangkok",
    "Asia/Singapore",
    "Asia/Shanghai",
    "Asia/Tokyo",
    // Australia and New Zealand
    "Australia/Perth",
    "Australia/Sydney",
    "Pacific/Auckland",
] as const;

// What the "Create organization" form starts with when no time zone in the list fits the phone's
// (getPhoneOrganizationTimeZone). The same as Rust's DEFAULT_TIME_ZONE.
export const DEFAULT_ORGANIZATION_TIME_ZONE = "America/New_York";
