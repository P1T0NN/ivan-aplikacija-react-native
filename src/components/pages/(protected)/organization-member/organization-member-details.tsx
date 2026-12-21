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
import { formatLongDate } from "@/utils/formatLongDate";

// TYPES
import type { SymbolViewProps } from "expo-symbols";
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberDetailsProps = {
    member: OrganizationMember;
};

type DetailRow = {
    icon: SymbolViewProps["name"];
    label: string;
    value: string;
};

// A grouped card of facts about the member, like iOS Settings: role, when they joined (the full date, since there's
// room here) and email.
export function OrganizationMemberDetails({ member }: OrganizationMemberDetailsProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];

    const roleValue = member.isOwner
        ? t("OrganizationMemberPage.OrganizationMemberDetails.owner")
        : member.roleName;

    const detailRows: DetailRow[] = [
        {
            icon: { ios: "person.crop.circle", android: "account_circle" },
            label: t("OrganizationMemberPage.OrganizationMemberDetails.role"),
            value: roleValue,
        },
        {
            icon: { ios: "calendar", android: "calendar_today" },
            label: t("OrganizationMemberPage.OrganizationMemberDetails.joined"),
            value: formatLongDate(member.joinedAt, i18n.language),
        },
        {
            icon: { ios: "envelope", android: "mail" },
            label: t("OrganizationMemberPage.OrganizationMemberDetails.email"),
            value: member.email,
        },
    ];

    return (
        <View className="gap-2">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("OrganizationMemberPage.OrganizationMemberDetails.title")}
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
                            <Text>{detailRow.label}</Text>
                            <Text variant="muted" numberOfLines={1} className="flex-1 text-right">
                                {detailRow.value}
                            </Text>
                        </View>
                    </View>
                ))}
            </View>
        </View>
    );
}
