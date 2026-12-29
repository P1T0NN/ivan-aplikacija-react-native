// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { StripePageButton } from "@/features/subscriptions/components/stripe-page-button/stripe-page-button";
import { MyOrganizationCardDeleteButton } from "@/components/pages/(protected)/(tabs)/my-organizations/index/organization-card/my-organization-card-delete-button";

// DATA
import { LOCK_REASONS } from "@/features/subscriptions/data/lockReasonsData";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { MyOrganization } from "@/features/organizations/types/organizationsTypes";
import type { LockReason } from "@/features/subscriptions/types/subscriptionsTypes";

type MyOrganizationCardIsLockedProps = {
    organization: MyOrganization;
    lockReason: LockReason;
};

// The bottom of a locked organization's card, for its owner: why it's locked, that nothing was deleted, and the two ways
// out, paying for it or deleting it. Everyone else sees MyOrganizationCardIsPaused, which says nothing about money.
export function MyOrganizationCardIsLocked({ organization, lockReason }: MyOrganizationCardIsLockedProps) {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    const { label, buttonLabel, stripePage } = LOCK_REASONS[lockReason];

    return (
        <View className="gap-3">
            <Badge variant="destructive" className="self-start">
                <SymbolView
                    name={{ ios: "lock.fill", android: "lock" }}
                    size={12}
                    tintColor={theme.destructiveForeground}
                />
                {/* Not the badge's own white: dark mode's red is light, so it needs dark text. */}
                <Text className="text-destructive-foreground">{t(label)}</Text>
            </Badge>

            <Text variant="muted">{t("MyOrganizationsPage.MyOrganizationCardIsLocked.description")}</Text>

            <View className="flex-row justify-end gap-2">
                <MyOrganizationCardDeleteButton organization={organization} />

                <StripePageButton
                    organizationId={organization.id}
                    stripePage={stripePage}
                    label={t(buttonLabel)}
                    size="sm"
                />
            </View>
        </View>
    );
}
