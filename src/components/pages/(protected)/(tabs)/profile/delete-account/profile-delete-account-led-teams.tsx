// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { ProfileDeleteAccountLedTeamRow } from "@/components/pages/(protected)/(tabs)/profile/delete-account/profile-delete-account-led-team-row";

// TYPES
import type { LedTeam } from "@/features/teams/types/teamsTypes";

type ProfileDeleteAccountLedTeamsProps = {
    // Never empty: the screen leaves this out when the user leads no team.
    ledTeams: LedTeam[];
};

// Shown instead of the form while the user leads teams: which ones, and that each needs a new lead first. A row opens its
// team, where they can hand it over; "<" comes back here, and the list is already refreshed.
export function ProfileDeleteAccountLedTeams({ ledTeams }: ProfileDeleteAccountLedTeamsProps) {
    const { t } = useTranslation();

    return (
        <View className="gap-4">
            <View className="gap-1.5">
                <Text className="font-semibold">{t("ProfileDeleteAccountPage.ProfileDeleteAccountLedTeams.title")}</Text>
                <Text variant="muted">{t("ProfileDeleteAccountPage.ProfileDeleteAccountLedTeams.description")}</Text>
            </View>

            <View className="overflow-hidden rounded-2xl border border-border bg-card">
                {ledTeams.map((ledTeam, index) => (
                    <View key={ledTeam.id}>
                        {index > 0 && <Separator />}

                        <ProfileDeleteAccountLedTeamRow ledTeam={ledTeam} />
                    </View>
                ))}
            </View>
        </View>
    );
}
