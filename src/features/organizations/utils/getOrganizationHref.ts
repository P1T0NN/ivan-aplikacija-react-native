// TYPES
import type { Href } from "expo-router";

// The link to one organization's page, /{organizationId}. Used by every place that opens it (its
// card in the list, accepting an invitation), so the cast below lives in one spot.
// SAFETY: the generated route types only list this page as "/[organizationId]/index", but a trailing
// "/index" matches no route at runtime ("Unmatched route"): a folder's index.tsx lives at the folder's own URL, which
// is what this returns. The cast skips tsc's route check for this link, so a typo here isn't caught. Drop it once the
// generated types list "/[organizationId]".
export function getOrganizationHref(organizationId: string) {
    return `/${encodeURIComponent(organizationId)}` as Href;
}
