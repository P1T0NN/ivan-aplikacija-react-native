// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { SalesComparison } from "@/features/sales/components/sales-comparison/sales-comparison";
import { OrganizationHomeSalesChart } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-sales-chart";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { formatMoney } from "@/utils/formatMoney";
import { getIdentityColors } from "@/utils/getIdentityColors";

// TYPES
import type { SalesTotals } from "@/features/sales/types/salesTypes";

type OrganizationHomeSalesHeroProps = {
    // Whose sales, e.g. "Your sales".
    title: string;
    // Of the last 30 days.
    sales: SalesTotals & { totalItems?: number };
    // The member whose sales these are, for the chart. Left out: everyone's.
    userId?: string;
    // Opens all of them.
    onPress: () => void;
};

// The big card on the organization's Home, in the organization's own color (like its avatar): what the sales of the last 30
// days add up to, compared with the 30 days before, a bar for each day, how many there are, and what one is worth on average.
export function OrganizationHomeSalesHero({
    title,
    sales,
    userId,
    onPress,
}: OrganizationHomeSalesHeroProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];
    const { id: organizationId, currency } = useCurrentOrganization();

    // Inline `style`: the color is computed per organization, and NativeWind only knows fixed classes (see
    // OrganizationAvatar). Text stays in the normal text color, readable on every tint.
    const { tint, strong } = getIdentityColors(organizationId, theme);
    const cardStyle = { backgroundColor: tint };
    const accentStyle = { backgroundColor: strong };

    const { totalAmount, totalItems: saleCount = 0 } = sales;
    const hasSales = saleCount > 0;
    const averageAmount = hasSales ? Math.round(totalAmount / saleCount) : 0;

    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            className="gap-6 overflow-hidden rounded-3xl p-6 active:opacity-80"
            style={cardStyle}
        >
            {/* Decoration: two soft circles in the corner, cut off by the card. */}
            <View
                pointerEvents="none"
                className="absolute -right-16 -top-20 size-56 rounded-full opacity-10"
                style={accentStyle}
            />
            <View
                pointerEvents="none"
                className="absolute -right-6 top-16 size-28 rounded-full opacity-10"
                style={accentStyle}
            />

            <View className="flex-row items-center gap-3">
                <View className="flex-1">
                    <Text className="text-lg font-semibold">{title}</Text>
                    <Text className="text-sm text-foreground/70">
                        {t("OrganizationPage.OrganizationHomeSalesHero.period")}
                    </Text>
                </View>

                <View className="size-10 items-center justify-center rounded-full" style={accentStyle}>
                    <SymbolView
                        name={{ ios: "arrow.up.right", android: "arrow_outward" }}
                        size={18}
                        tintColor={theme.background}
                    />
                </View>
            </View>

            <View className="gap-2">
                <Text
                    className="text-5xl font-extrabold tracking-tight"
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.5}
                >
                    {formatMoney(totalAmount, currency, i18n.language)}
                </Text>

                <SalesComparison sales={sales} period="30d" />
            </View>

            {hasSales && <OrganizationHomeSalesChart userId={userId} />}

            {hasSales ? (
                <View className="flex-row gap-8">
                    <View>
                        <Text className="text-xl font-bold">{saleCount}</Text>
                        <Text className="text-sm text-foreground/70">
                            {t("OrganizationPage.OrganizationHomeSalesHero.sales", { count: saleCount })}
                        </Text>
                    </View>

                    <View className="flex-1">
                        <Text className="text-xl font-bold" numberOfLines={1}>
                            {formatMoney(averageAmount, currency, i18n.language)}
                        </Text>
                        <Text className="text-sm text-foreground/70">
                            {t("OrganizationPage.OrganizationHomeSalesHero.average")}
                        </Text>
                    </View>
                </View>
            ) : (
                <Text className="text-sm text-foreground/70">
                    {t("OrganizationPage.OrganizationHomeSalesHero.noSales")}
                </Text>
            )}
        </Pressable>
    );
}
