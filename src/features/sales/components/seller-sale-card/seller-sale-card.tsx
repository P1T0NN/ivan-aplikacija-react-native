// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";
import { SaleFieldAnswers } from "@/features/sales/components/sale-field-answers/sale-field-answers";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { canOpenSaleSeller } from "@/features/sales/utils/canOpenSaleSeller";
import { formatDateTime } from "@/utils/formatDateTime";
import { formatMoney } from "@/utils/formatMoney";

// TYPES
import type { TeamSale } from "@/features/sales/types/salesTypes";

type SellerSaleCardProps<Sale> = {
    // With `teamName` where sales of several teams are together; null when the sale has no team.
    sale: Sale;
    // Opens the sheet with what the user can do with it (SaleSheet).
    onOpen: (sale: Sale) => void;
};

// One sale in a team's or an organization's list: who made it (with "You" on the user's own), when, for which team, the amount in the organization's
// currency, and the answers to the organization's custom fields. Tapping it opens what the user can do with it ("…" says
// so); not tappable when that's nothing.
export function SellerSaleCard<Sale extends TeamSale & { teamName?: string | null }>({
    sale,
    onOpen,
}: SellerSaleCardProps<Sale>) {
    const { i18n } = useTranslation();

    const theme = THEME[useColorScheme()];
    const organization = useCurrentOrganization();
    const { data: session } = authClient.useSession();

    const isOwnSale = session !== null && sale.sellerId === session.user.id;
    const hasActions = sale.canDelete || canOpenSaleSeller(organization, sale.sellerId);
    const accessibilityRole = hasActions ? "button" : undefined;

    const amountLabel = formatMoney(sale.amount, organization.currency, i18n.language);
    const dateLabel = formatDateTime(sale.createdAt, i18n.language);

    const handleOpen = () => {
        onOpen(sale);
    };

    return (
        <Pressable
            accessibilityRole={accessibilityRole}
            disabled={!hasActions}
            onPress={handleOpen}
            className="mx-5 mb-3 gap-1 rounded-2xl border border-border bg-card p-4 active:opacity-70"
        >
            <View className="flex-row items-center gap-3">
                <OrganizationMemberAvatar name={sale.sellerName} image={sale.sellerImage} />

                <View className="flex-1 gap-0.5">
                    <View className="flex-row items-center gap-2">
                        <Text className="shrink font-semibold" numberOfLines={1}>
                            {sale.sellerName}
                        </Text>

                        {isOwnSale && <OrganizationYouIndicator />}
                    </View>
                    <Text variant="muted">{dateLabel}</Text>

                    {sale.teamName && (
                        <Text variant="muted" numberOfLines={1}>
                            {sale.teamName}
                        </Text>
                    )}
                </View>

                <Text className="text-lg font-semibold">{amountLabel}</Text>

                {hasActions && (
                    <SymbolView
                        name={{ ios: "ellipsis", android: "more_horiz" }}
                        size={18}
                        tintColor={theme.mutedForeground}
                    />
                )}
            </View>

            <SaleFieldAnswers answers={sale.fields} />
        </Pressable>
    );
}
