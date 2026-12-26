// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ChoiceSheetButton } from "@/components/ui/custom-components/choice-sheet-button/choice-sheet-button";

// TYPES
import type { SaleTeam } from "@/features/sales/types/salesTypes";

type SalesTeamFilterProps = {
    // Every team there are sales for, whatever is picked. Undefined while the sales load.
    teams: SaleTeam[] | undefined;
    // null: every team.
    teamId: string | null;
    onTeamChange: (teamId: string | null) => void;
};

// Picks one team's sales in a list with sales of several. Nothing when there's no choice to make.
export function SalesTeamFilter({ teams = [], teamId, onTeamChange }: SalesTeamFilterProps) {
    const { t } = useTranslation();

    // With one team there is nothing to choose between. Kept while a team is picked, so it can always be undone.
    const canFilterByTeam = teams.length > 1 || teamId !== null;

    const teamOptions: { value: string | null; label: string }[] = [
        { value: null, label: t("SalesFeature.SalesTeamFilter.allTeams") },
        ...teams.map((team) => ({ value: team.id, label: team.name })),
    ];
    const selectedTeamLabel =
        teamOptions.find((teamOption) => teamOption.value === teamId)?.label ??
        t("SalesFeature.SalesTeamFilter.team");

    if (!canFilterByTeam) return null;

    return (
        <View className="flex-row">
            <ChoiceSheetButton
                icon={{ ios: "person.3", android: "groups" }}
                title={t("SalesFeature.SalesTeamFilter.team")}
                options={teamOptions}
                value={teamId}
                onChange={onTeamChange}
                accessibilityLabel={t("SalesFeature.SalesTeamFilter.filterByTeam", {
                    team: selectedTeamLabel,
                })}
                fallbackLabel={selectedTeamLabel}
            />
        </View>
    );
}
