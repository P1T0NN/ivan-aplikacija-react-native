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
import { useCurrentOrganizationId } from "@/features/organizations/hooks/useCurrentOrganizationId";

// UTILS
import { cn } from "@/utils/cn";

type MyOrganizationMembersPendingAlertProps = {
    hasPendingJoinRequests: boolean;
    hasPendingInvitations: boolean;
};

// A tappable card under the Members title when something is waiting: people who asked to join with the join code,
// invitations sent that nobody accepted yet, or both. It opens the screen that lists them. Nothing waiting: nothing
// shown. Rust only says true when the user's role may manage them, so no permission check here.
// The organization's side of MyOrganizationsPendingAlert, with the same looks: a join request needs the user to act
// (accept or decline), so it gets the inverted card with a red dot. Sent invitations alone only need waiting, so
// they get the calm muted card.
export function MyOrganizationMembersPendingAlert({
    hasPendingJoinRequests,
    hasPendingInvitations,
}: MyOrganizationMembersPendingAlertProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];
    const organizationId = useCurrentOrganizationId();

    if (!hasPendingJoinRequests && !hasPendingInvitations) return null;

    const isActionNeeded = hasPendingJoinRequests;

    let title = t("MyOrganizationMembersPage.MyOrganizationMembersPendingAlert.invitationsTitle");
    let description = t(
        "MyOrganizationMembersPage.MyOrganizationMembersPendingAlert.invitationsDescription",
    );

    if (hasPendingJoinRequests && hasPendingInvitations) {
        title = t("MyOrganizationMembersPage.MyOrganizationMembersPendingAlert.bothTitle");
        description = t(
            "MyOrganizationMembersPage.MyOrganizationMembersPendingAlert.bothDescription",
        );
    } else if (hasPendingJoinRequests) {
        title = t("MyOrganizationMembersPage.MyOrganizationMembersPendingAlert.joinRequestsTitle");
        description = t(
            "MyOrganizationMembersPage.MyOrganizationMembersPendingAlert.joinRequestsDescription",
        );
    }

    const icon = isActionNeeded
        ? ({ ios: "person.badge.plus", android: "person_add" } as const)
        : ({ ios: "envelope", android: "mail" } as const);
    // Icons and chevron follow the card's text color: light on the inverted card, muted on the calm one.
    const iconColor = isActionNeeded ? theme.primaryForeground : theme.foreground;
    const chevronColor = isActionNeeded ? theme.primaryForeground : theme.mutedForeground;

    const handleOpenJoinRequestsAndInvitations = () => {
        // Opens on what needs the user: the join requests when one is waiting, otherwise the invitations.
        router.push({
            pathname: "/organization-members/[organizationId]/join-requests-and-invitations",
            params: { organizationId, tab: isActionNeeded ? "requests" : "invitations" },
        });
    };

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${title}. ${description}`}
            onPress={handleOpenJoinRequestsAndInvitations}
            className={cn(
                "flex-row items-center gap-3 rounded-2xl p-4 active:opacity-80",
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
