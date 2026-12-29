// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";

// CONFIG
import { TRIAL_WARNING_IN_DAYS } from "@/features/subscriptions/config";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { formatLongDate } from "@/utils/formatLongDate";
import { getTrialDaysLeft } from "@/features/subscriptions/utils/getTrialDaysLeft";

// TYPES
import type { LocksAtReason } from "@/features/subscriptions/types/subscriptionsTypes";

type MyOrganizationCardLocksAtProps = {
    locksAt: string;
    locksAtReason: LocksAtReason | null;
    // When the list was fetched: the days left of a trial count from it.
    fetchedAt: number;
};

// On an open organization's card, when it will lock unless the owner pays. Only the owner gets the date from Rust.
// A free trial: "Free trial · 14 days left", calm until its last days. Anything else is a warning, "Open until {date}",
// without saying why: a failed payment, a cancelled subscription, or the time left from a previous owner.
export function MyOrganizationCardLocksAt({ locksAt, locksAtReason, fetchedAt }: MyOrganizationCardLocksAtProps) {
    const { t, i18n } = useTranslation();
    const theme = THEME[useColorScheme()];

    const trialDaysLeft = getTrialDaysLeft(locksAt, locksAtReason, fetchedAt);
    const isCalm = trialDaysLeft !== null && trialDaysLeft > TRIAL_WARNING_IN_DAYS;

    const locksAtLabel =
        trialDaysLeft === null
            ? t("MyOrganizationsPage.MyOrganizationCardLocksAt.openUntil", {
                  date: formatLongDate(locksAt, i18n.language),
              })
            : t("MyOrganizationsPage.MyOrganizationCardLocksAt.trialDaysLeft", { count: trialDaysLeft });

    return (
        <Badge variant="outline" className="self-start">
            {isCalm ? (
                <SymbolView name={{ ios: "gift.fill", android: "redeem" }} size={12} tintColor={theme.primary} />
            ) : (
                <SymbolView
                    name={{ ios: "exclamationmark.triangle.fill", android: "warning" }}
                    size={12}
                    tintColor={theme.destructive}
                />
            )}
            <Text>{locksAtLabel}</Text>
        </Badge>
    );
}
