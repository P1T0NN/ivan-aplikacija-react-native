// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { canOpenSaleSeller } from "@/features/sales/utils/canOpenSaleSeller";
import { formatMoney } from "@/utils/formatMoney";
import { formatShortDateTime } from "@/utils/formatShortDateTime";

// TYPES
import type { HomeSale } from "@/features/sales/types/salesTypes";

type OrganizationHomeLatestSaleRowProps = {
    sale: HomeSale;
    // Opens the sheet with what the user can do with it (SaleSheet).
    onOpen: (sale: HomeSale) => void;
};

// One of the latest sales on the organization's Home: who made it (with "You" on the user's own), when, and the amount. Among the user's own sales there's
// no seller, so the team it was for takes their place.
export function OrganizationHomeLatestSaleRow({ sale, onOpen }: OrganizationHomeLatestSaleRowProps) {
    const { t, i18n } = useTranslation();

    const organization = useCurrentOrganization();
    const { data: session } = authClient.useSession();

    const { sellerName, sellerImage = null } = sale;
    const isOwnSale = session !== null && sale.sellerId === session.user.id;
    const hasActions = sale.canDelete || canOpenSaleSeller(organization, sale.sellerId);
    const accessibilityRole = hasActions ? "button" : undefined;

    const titleLabel =
        sellerName ?? sale.teamName ?? t("OrganizationPage.OrganizationHomeLatestSaleRow.noTeam");
    const dateLabel = formatShortDateTime(sale.createdAt, i18n.language);

    const handleOpen = () => {
        onOpen(sale);
    };

    return (
        <View>
            <Pressable
                accessibilityRole={accessibilityRole}
                disabled={!hasActions}
                onPress={handleOpen}
                className="flex-row items-center gap-3 px-4 py-3 active:bg-muted"
            >
                {sellerName !== undefined && (
                    <OrganizationMemberAvatar name={sellerName} image={sellerImage} />
                )}

                <View className="flex-1 gap-0.5">
                    <View className="flex-row items-center gap-2">
                        <Text className="shrink font-semibold" numberOfLines={1}>
                            {titleLabel}
                        </Text>

                        {isOwnSale && <OrganizationYouIndicator />}
                    </View>
                    <Text variant="muted">{dateLabel}</Text>
                </View>

                <Text className="font-semibold">
                    {formatMoney(sale.amount, organization.currency, i18n.language)}
                </Text>
            </Pressable>

            <Separator />
        </View>
    );
}
