// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationSettingsDetailsProps = {
    organization: OrganizationDetails;
};

// The organization's name and link (@slug), read-only, like iOS Settings. They're changed on Edit Organization
// ("Edit" in the header, with edit_organization); the link never changes, so links that use it keep working.
export function MyOrganizationSettingsDetails({ organization }: MyOrganizationSettingsDetailsProps) {
    const { t } = useTranslation();

    const slugLabel = `@${organization.slug}`;

    return (
        <View className="gap-2">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("MyOrganizationSettingsPage.MyOrganizationSettingsDetails.title")}
            </Text>

            <View className="rounded-2xl border border-border bg-card px-4">
                <View className="flex-row items-center gap-3 py-3.5">
                    <Text>{t("MyOrganizationSettingsPage.MyOrganizationSettingsDetails.name")}</Text>
                    <Text variant="muted" numberOfLines={1} className="flex-1 text-right">
                        {organization.name}
                    </Text>
                </View>

                <Separator />

                <View className="flex-row items-center gap-3 py-3.5">
                    <Text>{t("MyOrganizationSettingsPage.MyOrganizationSettingsDetails.link")}</Text>
                    <Text variant="muted" numberOfLines={1} className="flex-1 text-right">
                        {slugLabel}
                    </Text>
                </View>
            </View>
        </View>
    );
}
