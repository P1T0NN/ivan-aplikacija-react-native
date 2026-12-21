// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";
import { useOptimisticMutation } from "@/lib/tanstackQuery/useOptimisticMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { OrganizationAvatar } from "@/features/organizations/components/organization-avatar/organization-avatar";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// MUTATIONS
import { acceptMyOrganizationInvitation } from "@/features/organizations/mutations/acceptMyOrganizationInvitation";
import { declineMyOrganizationInvitation } from "@/features/organizations/mutations/declineMyOrganizationInvitation";

// UTILS
import { cn } from "@/utils/cn";
import { getDaysUntil } from "@/utils/getDaysUntil";
import { getMyOrganizationHref } from "@/features/organizations/utils/getMyOrganizationHref";

// TYPES
import type { MyOrganizationInvitation } from "@/features/organizations/types/organizationsTypes";

type UserInvitationsAndRequestsInvitationCardProps = {
    invitation: MyOrganizationInvitation;
    // When the list was fetched (the query's dataUpdatedAt): days until expiry count from it, so render stays pure.
    fetchedAt: number;
};

// An invitation someone sent the user: which organization, who invited them, when it expires, and two buttons to
// answer. It needs the user, so the buttons are big and side by side. Accepting joins right away and opens the
// organization; declining removes the card.
export function UserInvitationsAndRequestsInvitationCard({
    invitation,
    fetchedAt,
}: UserInvitationsAndRequestsInvitationCardProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const daysUntilExpiry = getDaysUntil(invitation.expiresAt, fetchedAt);
    // The last day is the last chance: the countdown turns red.
    const isExpiringSoon = daysUntilExpiry <= 1;
    const expiryLabel =
        daysUntilExpiry === 0
            ? t(
                  "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationCard.expiresToday",
              )
            : t(
                  "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationCard.expiresInDays",
                  {
                      count: daysUntilExpiry,
                  },
              );

    const acceptInvitationMutation = useAppMutation(acceptMyOrganizationInvitation, {
        successMessage: t(
            "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationCard.joined",
            { organizationName: invitation.organizationName },
        ),
        // Opens the organization it joined, before the refetch removes this card.
        onSuccess: ({ organizationId }) => router.push(getMyOrganizationHref(organizationId)),
    });

    const declineInvitationMutation = useOptimisticMutation(declineMyOrganizationInvitation, {
        successMessage: t(
            "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationCard.declined",
        ),
    });

    // One answer at a time: while either runs, both buttons wait.
    const isAnswering = acceptInvitationMutation.isPending || declineInvitationMutation.isPending;

    const handleAcceptInvitation = () => {
        acceptInvitationMutation.mutate(invitation.id);
    };

    const handleDeclineInvitation = () => {
        declineInvitationMutation.mutate(invitation.id);
    };

    return (
        <View className="mx-5 mb-3 gap-4 rounded-2xl border border-foreground/15 bg-card p-4">
            <View className="flex-row items-center gap-3">
                <OrganizationAvatar
                    organizationId={invitation.organizationId}
                    name={invitation.organizationName}
                />

                <View className="flex-1 gap-1">
                    <Text className="text-base font-semibold" numberOfLines={1}>
                        {invitation.organizationName}
                    </Text>

                    <View className="flex-row items-center gap-1.5">
                        <SymbolView
                            name={{ ios: "envelope.fill", android: "mail" }}
                            size={12}
                            tintColor={theme.mutedForeground}
                        />
                        <Text variant="muted" numberOfLines={1} className="shrink">
                            {t(
                                "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationCard.invitedBy",
                                { inviterName: invitation.inviterName },
                            )}
                        </Text>
                    </View>

                    <View className="flex-row items-center gap-1.5">
                        <SymbolView
                            name={{ ios: "clock", android: "schedule" }}
                            size={12}
                            tintColor={isExpiringSoon ? theme.destructive : theme.mutedForeground}
                        />
                        <Text
                            className={cn(
                                "text-sm",
                                isExpiringSoon ? "text-destructive" : "text-muted-foreground",
                            )}
                        >
                            {expiryLabel}
                        </Text>
                    </View>
                </View>
            </View>

            <View className="flex-row gap-3">
                <Button
                    variant="outline"
                    className="flex-1"
                    disabled={isAnswering}
                    onPress={handleDeclineInvitation}
                >
                    {declineInvitationMutation.isPending && <Spinner />}
                    <Text>
                        {t(
                            "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationCard.decline",
                        )}
                    </Text>
                </Button>

                <Button className="flex-1" disabled={isAnswering} onPress={handleAcceptInvitation}>
                    {acceptInvitationMutation.isPending && <Spinner />}
                    <Text>
                        {t(
                            "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationCard.accept",
                        )}
                    </Text>
                </Button>
            </View>
        </View>
    );
}
