// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// Large "Teams" title with the organization's name under it. LegendListOffset's summary row ("3 teams") follows.
// The "+" to create a team is in the native header, declared by the organization's layout.
export function OrganizationTeamsHeader() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    return (
        <View className="gap-1 px-5 pb-1 pt-4">
            <Text variant="h1" className="text-left">
                {t("OrganizationTeamsPage.OrganizationTeamsHeader.title")}
            </Text>

            <Text variant="muted" className="text-base" numberOfLines={1}>
                {organization.name}
            </Text>
        </View>
    );
}
