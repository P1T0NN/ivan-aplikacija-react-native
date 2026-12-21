// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";

type MyOrganizationSettingsHeaderProps = {
    // undefined while the organization loads: a placeholder line instead.
    organizationName: string | undefined;
};

// Large "Settings" title with the organization's name under it, like the Members tab's header.
export function MyOrganizationSettingsHeader({ organizationName }: MyOrganizationSettingsHeaderProps) {
    const { t } = useTranslation();

    return (
        <View className="gap-1 px-5 pb-1 pt-4">
            <Text variant="h1" className="text-left">
                {t("MyOrganizationSettingsPage.MyOrganizationSettingsHeader.title")}
            </Text>

            {organizationName === undefined ? (
                <Skeleton className="h-4 w-32" />
            ) : (
                <Text variant="muted" className="text-base" numberOfLines={1}>
                    {organizationName}
                </Text>
            )}
        </View>
    );
}
