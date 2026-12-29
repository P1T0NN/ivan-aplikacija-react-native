// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { NewOrganizationAccess } from "@/features/subscriptions/types/subscriptionsTypes";

type MyOrganizationsCreateOrganizationAccessNoticeProps = {
    // "free" shows nothing, so the screen leaves it out.
    newOrganizationAccess: Exclude<NewOrganizationAccess, "free">;
    trialInDays: number;
};

// Above the create button, so nobody is surprised after tapping it: the new organization gets a free trial, or it needs a
// subscription because the user's trial is already used.
export function MyOrganizationsCreateOrganizationAccessNotice({
    newOrganizationAccess,
    trialInDays,
}: MyOrganizationsCreateOrganizationAccessNoticeProps) {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    const isTrial = newOrganizationAccess === "trial";

    const icon = isTrial
        ? ({ ios: "gift.fill", android: "redeem" } as const)
        : ({ ios: "creditcard.fill", android: "credit_card" } as const);

    const title = isTrial
        ? t("MyOrganizationsCreateOrganizationPage.MyOrganizationsCreateOrganizationAccessNotice.trialTitle", {
              count: trialInDays,
          })
        : t("MyOrganizationsCreateOrganizationPage.MyOrganizationsCreateOrganizationAccessNotice.needsPaymentTitle");

    const description = isTrial
        ? t("MyOrganizationsCreateOrganizationPage.MyOrganizationsCreateOrganizationAccessNotice.trialDescription")
        : t(
              "MyOrganizationsCreateOrganizationPage.MyOrganizationsCreateOrganizationAccessNotice.needsPaymentDescription",
          );

    return (
        <View className="flex-row gap-3 rounded-2xl border border-border bg-muted p-4">
            <SymbolView name={icon} size={20} tintColor={theme.primary} />

            <View className="flex-1 gap-0.5">
                <Text className="font-semibold">{title}</Text>
                <Text variant="muted">{description}</Text>
            </View>
        </View>
    );
}
