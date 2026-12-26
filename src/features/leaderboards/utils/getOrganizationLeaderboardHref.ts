// TYPES
import type { Href } from "expo-router";

// The link to the organization's leaderboard, /{organizationId}/leaderboard.
// SAFETY: the same cast as getTeamHref, for the same reason: while the dev server runs, the generated route types can list
// this page only with a trailing "/index", which matches no route at runtime. tsc doesn't check this link, so a typo here
// isn't caught.
export function getOrganizationLeaderboardHref(organizationId: string) {
    return `/${encodeURIComponent(organizationId)}/leaderboard` as Href;
}
