// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// The organization's name and what roles are for. LegendListOffset's summary row ("3 roles") follows. The "Roles"
// title and the "+" to create a role are in the native header, declared by the page.
export function OrganizationRolesHeader() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    return (
        <View className="gap-1 px-5 pb-1 pt-4">
            <Text className="text-lg font-semibold" numberOfLines={1}>
                {organization.name}
            </Text>

            <Text variant="muted">
                {t("OrganizationRolesPage.OrganizationRolesHeader.description")}
            </Text>
        </View>
    );
}
