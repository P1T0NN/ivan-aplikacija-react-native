// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type OrganizationTeamsEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
};

// Shown when the list has no teams: its error with a retry if the request failed, otherwise that there are none, with a button for the owner to create the first one. Without view_all_teams the list
// only has the user's own teams, so then it says they're not in one, not that the organization has none.
export function OrganizationTeamsEmpty({ query }: OrganizationTeamsEmptyProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];
    const organization = useCurrentOrganization();
    const organizationId = organization.id;

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    // Only the organization's owner can create teams; everyone else only reads that there are none.
    const canCreateTeam = organization.isOwner;
    const canViewAllTeams = hasOrganizationPermission(organization, "view_all_teams");

    let title = t("OrganizationTeamsPage.OrganizationTeamsEmpty.title");
    let description = t("OrganizationTeamsPage.OrganizationTeamsEmpty.memberDescription");

    if (canCreateTeam) {
        description = t("OrganizationTeamsPage.OrganizationTeamsEmpty.ownerDescription");
    } else if (!canViewAllTeams) {
        title = t("OrganizationTeamsPage.OrganizationTeamsEmpty.notInTeamTitle");
        description = t("OrganizationTeamsPage.OrganizationTeamsEmpty.notInTeamDescription");
    }

    const handleCreateTeam = () => {
        router.push({
            pathname: "/[organizationId]/teams/create-team",
            params: { organizationId },
        });
    };

    return (
        <EmptyState
            icon={{ ios: "person.3", android: "groups" }}
            title={title}
            description={description}
        >
            {canCreateTeam && (
                <Button size="lg" className="w-full max-w-xs" onPress={handleCreateTeam}>
                    <SymbolView
                        name={{ ios: "plus", android: "add" }}
                        size={16}
                        tintColor={theme.primaryForeground}
                    />
                    <Text>{t("OrganizationTeamsPage.OrganizationTeamsEmpty.createTeam")}</Text>
                </Button>
            )}
        </EmptyState>
    );
}
