// TYPES
import type { Href } from "expo-router";

// The link to one team's page, /{organizationId}/teams/{teamId}. Used by every place that opens it (its card in the
// list, creating a team), so the cast below lives in one spot.
// SAFETY: the same cast as getOrganizationHref, for the same reason: the generated route types only list this page with
// a trailing "/index", which matches no route at runtime. tsc doesn't check this link, so a typo here isn't caught.
export function getTeamHref(organizationId: string, teamId: string) {
    return `/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}` as Href;
}
