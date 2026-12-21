// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { formatMonthYear } from "@/utils/formatMonthYear";

// TYPES
import type { SymbolViewProps } from "expo-symbols";
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationYouDetailsProps = {
    organization: OrganizationDetails;
};

type DetailRow = {
    icon: SymbolViewProps["name"];
    label: string;
    value: string;
};

// A grouped card of facts about the organization, like iOS Settings: the user's role and when it was created.
export function MyOrganizationYouDetails({ organization }: MyOrganizationYouDetailsProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];

    const detailRows: DetailRow[] = [
        {
            icon: { ios: "person.crop.circle", android: "account_circle" },
            label: t("MyOrganizationYouPage.MyOrganizationYouDetails.yourRole"),
            value: organization.roleName,
        },
        {
            icon: { ios: "calendar", android: "calendar_today" },
            label: t("MyOrganizationYouPage.MyOrganizationYouDetails.created"),
            value: formatMonthYear(organization.createdAt, i18n.language),
        },
    ];

    return (
        <View className="gap-2">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("MyOrganizationYouPage.MyOrganizationYouDetails.title")}
            </Text>

            <View className="rounded-2xl border border-border bg-card px-4">
                {detailRows.map((detailRow, index) => (
                    <View key={detailRow.label}>
                        {index > 0 && <Separator />}

                        <View className="flex-row items-center gap-3 py-3.5">
                            <SymbolView
                                name={detailRow.icon}
                                size={18}
                                tintColor={theme.mutedForeground}
                            />
                            <Text className="flex-1">{detailRow.label}</Text>
                            <Text
                                variant="muted"
                                numberOfLines={1}
                                className="max-w-[55%] text-right"
                            >
                                {detailRow.value}
                            </Text>
                        </View>
                    </View>
                ))}
            </View>
        </View>
    );
}
