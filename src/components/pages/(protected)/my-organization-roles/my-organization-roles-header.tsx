// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";

type MyOrganizationRolesHeaderProps = {
    // undefined while the organization loads: a placeholder line instead.
    organizationName: string | undefined;
};

// Large "Roles" title with the organization's name under it, and what roles are for. LegendListOffset's summary row
// ("3 roles") follows. The "+" to create a role is in the native header, declared by the organization's layout.
export function MyOrganizationRolesHeader({ organizationName }: MyOrganizationRolesHeaderProps) {
    const { t } = useTranslation();

    return (
        <View className="gap-4 px-5 pb-1 pt-4">
            <View className="gap-1">
                <Text variant="h1" className="text-left">
                    {t("MyOrganizationRolesPage.MyOrganizationRolesHeader.title")}
                </Text>

                {organizationName === undefined ? (
                    <Skeleton className="h-4 w-32" />
                ) : (
                    <Text variant="muted" className="text-base" numberOfLines={1}>
                        {organizationName}
                    </Text>
                )}
            </View>

            <Text variant="muted">
                {t("MyOrganizationRolesPage.MyOrganizationRolesHeader.description")}
            </Text>
        </View>
    );
}
