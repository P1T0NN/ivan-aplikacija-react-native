// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { SaleFieldAnswers } from "@/features/sales/components/sale-field-answers/sale-field-answers";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { formatDateTime } from "@/utils/formatDateTime";
import { formatMoney } from "@/utils/formatMoney";

// TYPES
import type { MemberSale } from "@/features/sales/types/salesTypes";

type OrganizationMemberSaleCardProps = {
    sale: MemberSale;
    // Opens the sheet with what the user can do with it (SaleSheet).
    onOpen: (sale: MemberSale) => void;
};

// One sale: the amount in the organization's currency, the team it was for, when it was recorded, and the
// answers to the organization's custom fields. If the user may delete it, tapping it opens that ("…" says so).
export function OrganizationMemberSaleCard({ sale, onOpen }: OrganizationMemberSaleCardProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];
    const { currency } = useCurrentOrganization();

    const accessibilityRole = sale.canDelete ? "button" : undefined;

    const amountLabel = formatMoney(sale.amount, currency, i18n.language);
    const dateLabel = formatDateTime(sale.createdAt, i18n.language);
    const teamLabel =
        sale.teamName ?? t("OrganizationMemberSalesPage.OrganizationMemberSaleCard.noTeam");

    const handleOpen = () => {
        onOpen(sale);
    };

    return (
        <Pressable
            accessibilityRole={accessibilityRole}
            disabled={!sale.canDelete}
            onPress={handleOpen}
            className="mx-5 mb-3 gap-1 rounded-2xl border border-border bg-card p-4 active:opacity-70"
        >
            <View className="flex-row items-center justify-between gap-3">
                <Text className="text-lg font-semibold">{amountLabel}</Text>

                {sale.canDelete && (
                    <SymbolView
                        name={{ ios: "ellipsis", android: "more_horiz" }}
                        size={18}
                        tintColor={theme.mutedForeground}
                    />
                )}
            </View>

            <View className="flex-row items-center justify-between gap-3">
                <Text variant="muted" className="flex-1" numberOfLines={1}>
                    {teamLabel}
                </Text>
                <Text variant="muted">{dateLabel}</Text>
            </View>

            <SaleFieldAnswers answers={sale.fields} />
        </Pressable>
    );
}
