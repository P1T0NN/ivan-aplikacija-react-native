// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// Large "Settings" title with the organization's name under it, like the Members tab's header.
export function OrganizationSettingsHeader() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    return (
        <View className="gap-1 px-5 pb-1 pt-4">
            <Text variant="h1" className="text-left">
                {t("OrganizationSettingsPage.OrganizationSettingsHeader.title")}
            </Text>

            <Text variant="muted" className="text-base" numberOfLines={1}>
                {organization.name}
            </Text>
        </View>
    );
}
