// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { cn } from "@/utils/cn";

type MyOrganizationsPendingAlertProps = {
    hasPendingInvitation: boolean;
    hasPendingJoinRequest: boolean;
};

// A tappable card under the Organizations title when something is waiting: an invitation to answer, a join request
// the owner hasn't answered, or both. It opens the screen that lists them. Nothing waiting: nothing shown.
// An invitation needs the user to act (accept or decline), so it gets the strongest look the black-and-white theme
// has: an inverted card with a red dot. A join request alone only needs waiting, so it gets a calm muted card.
export function MyOrganizationsPendingAlert({
    hasPendingInvitation,
    hasPendingJoinRequest,
}: MyOrganizationsPendingAlertProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    if (!hasPendingInvitation && !hasPendingJoinRequest) return null;

    const isActionNeeded = hasPendingInvitation;

    let title = t("MyOrganizationsPage.MyOrganizationsPendingAlert.joinRequestTitle");
    let description = t("MyOrganizationsPage.MyOrganizationsPendingAlert.joinRequestDescription");

    if (hasPendingInvitation && hasPendingJoinRequest) {
        title = t("MyOrganizationsPage.MyOrganizationsPendingAlert.bothTitle");
        description = t("MyOrganizationsPage.MyOrganizationsPendingAlert.bothDescription");
    } else if (hasPendingInvitation) {
        title = t("MyOrganizationsPage.MyOrganizationsPendingAlert.invitationTitle");
        description = t("MyOrganizationsPage.MyOrganizationsPendingAlert.invitationDescription");
    }

    const icon = isActionNeeded
        ? ({ ios: "envelope.fill", android: "mail" } as const)
        : ({ ios: "clock.fill", android: "schedule" } as const);
    // Icons and chevron follow the card's text color: light on the inverted card, muted on the calm one.
    const iconColor = isActionNeeded ? theme.primaryForeground : theme.foreground;
    const chevronColor = isActionNeeded ? theme.primaryForeground : theme.mutedForeground;

    const handleOpenInvitationsAndRequests = () => {
        // Opens on what needs the user: the invitations when one is waiting, otherwise their requests.
        router.push({
            pathname: "/my-organizations/invitations-and-requests",
            params: { tab: isActionNeeded ? "invitations" : "requests" },
        });
    };

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${title}. ${description}`}
            onPress={handleOpenInvitationsAndRequests}
            className={cn(
                "mx-5 mb-2 flex-row items-center gap-3 rounded-2xl p-4 active:opacity-80",
                isActionNeeded ? "bg-primary" : "border border-border bg-muted",
            )}
        >
            <View>
                <View
                    className={cn(
                        "size-11 items-center justify-center rounded-full",
                        isActionNeeded ? "bg-primary-foreground/15" : "bg-background",
                    )}
                >
                    <SymbolView name={icon} size={20} tintColor={iconColor} />
                </View>

                {/* The "needs you" dot, ringed in the card's color so it reads as a badge on the icon. */}
                {isActionNeeded && (
                    <View className="absolute -right-0.5 -top-0.5 size-3.5 rounded-full border-2 border-primary bg-destructive" />
                )}
            </View>

            <View className="flex-1 gap-0.5">
                <Text
                    className={cn(
                        "font-semibold",
                        isActionNeeded ? "text-primary-foreground" : "text-foreground",
                    )}
                >
                    {title}
                </Text>
                <Text
                    className={cn(
                        "text-sm",
                        isActionNeeded ? "text-primary-foreground/75" : "text-muted-foreground",
                    )}
                >
                    {description}
                </Text>
            </View>

            <SymbolView
                name={{ ios: "chevron.right", android: "chevron_right" }}
                size={14}
                tintColor={chevronColor}
            />
        </Pressable>
    );
}
