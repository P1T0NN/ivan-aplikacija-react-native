// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";
import { useOptimisticMutation } from "@/lib/tanstackQuery/useOptimisticMutation";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";
import { OrganizationAvatar } from "@/features/organizations/components/organization-avatar/organization-avatar";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// MUTATIONS
import { cancelMyOrganizationJoinRequest } from "@/features/organizations/mutations/cancelMyOrganizationJoinRequest";

// UTILS
import { formatShortDate } from "@/utils/formatShortDate";
import { getMyOrganizationHref } from "@/features/organizations/utils/getMyOrganizationHref";

// TYPES
import type { MyOrganizationJoinRequest } from "@/features/organizations/types/organizationsTypes";

type UserInvitationsAndRequestsJoinCardProps = {
    joinRequest: MyOrganizationJoinRequest;
};

// A join request the user sent: which organization, when, and where it stands, as a badge. Only information, so it's
// a plain card with one small action that depends on the status: cancel while pending, open once accepted, nothing
// once declined.
export function UserInvitationsAndRequestsJoinCard({ joinRequest }: UserInvitationsAndRequestsJoinCardProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];

    const cancelJoinRequestMutation = useOptimisticMutation(cancelMyOrganizationJoinRequest, {
        successMessage: t(
            "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.cancelled",
        ),
    });

    const isPending = joinRequest.status === "pending";
    const isAccepted = joinRequest.status === "accepted";
    const isDeclined = joinRequest.status === "declined";

    // While pending: when it was sent. Once decided: when the owner answered.
    const dateLabel =
        joinRequest.decidedAt === null
            ? t("MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.requestedOn", {
                    date: formatShortDate(joinRequest.createdAt, i18n.language),
                })
            : t("MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.answeredOn", {
                    date: formatShortDate(joinRequest.decidedAt, i18n.language),
                });

    // The dialog closes right away: the card is already gone, so there's nothing to wait for.
    const handleCancelJoinRequest = (close: () => void) => {
        cancelJoinRequestMutation.mutate(joinRequest.id);
        close();
    };

    const handleOpenOrganization = () => {
        router.push(getMyOrganizationHref(joinRequest.organizationId));
    };

    return (
        <View className="mx-5 mb-3 gap-4 rounded-2xl border border-border bg-card p-4">
            <View className="flex-row items-center gap-3">
                <OrganizationAvatar
                    organizationId={joinRequest.organizationId}
                    name={joinRequest.organizationName}
                />

                <View className="flex-1 gap-0.5">
                    <Text className="text-base font-semibold" numberOfLines={1}>
                        {joinRequest.organizationName}
                    </Text>
                    
                    <Text variant="muted" numberOfLines={1}>
                        {dateLabel}
                    </Text>
                </View>

                {isPending && (
                    <Badge variant="secondary">
                        <SymbolView
                            name={{ ios: "clock", android: "schedule" }}
                            size={12}
                            tintColor={theme.secondaryForeground}
                        />
                        <Text>
                            {t("MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.pending")}
                        </Text>
                    </Badge>
                )}

                {isAccepted && (
                    <Badge>
                        <SymbolView
                            name={{ ios: "checkmark", android: "check" }}
                            size={12}
                            tintColor={theme.primaryForeground}
                        />
                        <Text>
                            {t(
                                "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.accepted",
                            )}
                        </Text>
                    </Badge>
                )}

                {isDeclined && (
                    <Badge variant="outline" className="border-destructive/40">
                        <SymbolView
                            name={{ ios: "xmark", android: "close" }}
                            size={12}
                            tintColor={theme.destructive}
                        />
                        <Text className="text-destructive">
                            {t(
                                "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.declined",
                            )}
                        </Text>
                    </Badge>
                )}
            </View>

            {isPending && (
                <ConfirmActionButton
                    label={t(
                        "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.cancelRequest",
                    )}
                    title={t(
                        "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.cancelTitle",
                        { organizationName: joinRequest.organizationName },
                    )}
                    description={t(
                        "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.cancelDescription",
                    )}
                    // Red, like other actions that take something back.
                    destructive
                    isPending={cancelJoinRequestMutation.isPending}
                    errorMessage={cancelJoinRequestMutation.errorMessage}
                    onOpen={cancelJoinRequestMutation.reset}
                    onConfirm={handleCancelJoinRequest}
                />
            )}

            {isAccepted && (
                <Button variant="outline" onPress={handleOpenOrganization}>
                    <Text>
                        {t(
                            "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinCard.openOrganization",
                        )}
                    </Text>
                </Button>
            )}
        </View>
    );
}
