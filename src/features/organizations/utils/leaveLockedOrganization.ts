// EXPO IMPORTS
import { router } from "expo-router";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// TYPES
import type { QueryClient } from "@tanstack/react-query";

// The organization somebody has open was just locked: back to the user's organizations, where its card says so, with fresh
// lists. Only the lists that aren't inside an organization: its own screens are still closing, so refetching those too
// would only fail with 423 again. Called by queryClient, for every query and mutation.
export function leaveLockedOrganization(queryClient: QueryClient) {
    router.dismissTo("/my-organizations");

    void queryClient.invalidateQueries({ queryKey: organizationsQueryKeys.myOrganizations() });
    void queryClient.invalidateQueries({ queryKey: salesQueryKeys.mySaleOrganizations() });
    void queryClient.invalidateQueries({ queryKey: teamsQueryKeys.myLedTeams() });
}
