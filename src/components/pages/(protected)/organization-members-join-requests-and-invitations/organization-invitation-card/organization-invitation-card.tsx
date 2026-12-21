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
import { OrganizationInvitationCardRevokeButton } from "@/components/pages/(protected)/organization-members-join-requests-and-invitations/organization-invitation-card/organization-invitation-card-revoke-button";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { cn } from "@/utils/cn";
import { getDaysUntil } from "@/utils/getDaysUntil";

// TYPES
import type { OrganizationInvitation } from "@/features/organizations/types/organizationsTypes";

type OrganizationInvitationCardProps = {
    organizationId: string;
    invitation: OrganizationInvitation;
    // When the list was fetched (the query's dataUpdatedAt): days until expiry count from it, so render stays pure.
    fetchedAt: number;
};

// An invitation the organization sent that nobody accepted yet: to which email, who sent it, and when it expires (or
// an "Expired" badge). Only waiting on the invited person, so it's a calm card with one action: revoke, which stops
// the email link from working.
export function OrganizationInvitationCard({
    organizationId,
    invitation,
    fetchedAt,
}: OrganizationInvitationCardProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const daysUntilExpiry = getDaysUntil(invitation.expiresAt, fetchedAt);
    // The last day: the countdown turns red, so it's clear the person hasn't much time left.
    const isExpiringSoon = daysUntilExpiry <= 1;
    const expiryLabel =
        daysUntilExpiry === 0
            ? t(
                  "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationCard.expiresToday",
              )
            : t(
                  "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationCard.expiresInDays",
                  { count: daysUntilExpiry },
              );

    return (
        <View className="mx-5 mb-3 gap-4 rounded-2xl border border-border bg-card p-4">
            <View className="flex-row items-center gap-3">
                <View className="size-11 items-center justify-center rounded-full bg-muted">
                    <SymbolView
                        name={{ ios: "envelope", android: "mail" }}
                        size={18}
                        tintColor={theme.mutedForeground}
                    />
                </View>

                <View className="flex-1 gap-0.5">
                    <Text className="text-base font-semibold" numberOfLines={1}>
                        {invitation.email}
                    </Text>
                    <Text variant="muted" numberOfLines={1}>
                        {t(
                            "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationCard.invitedBy",
                            { inviterName: invitation.inviterName },
                        )}
                    </Text>

                    {!invitation.isExpired && (
                        <Text
                            className={cn(
                                "text-xs",
                                isExpiringSoon ? "text-destructive" : "text-muted-foreground",
                            )}
                        >
                            {expiryLabel}
                        </Text>
                    )}
                </View>

                {invitation.isExpired && (
                    <Badge variant="secondary">
                        <SymbolView
                            name={{ ios: "clock", android: "schedule" }}
                            size={12}
                            tintColor={theme.secondaryForeground}
                        />
                        <Text>
                            {t(
                                "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationCard.expired",
                            )}
                        </Text>
                    </Badge>
                )}
            </View>

            <OrganizationInvitationCardRevokeButton
                organizationId={organizationId}
                invitation={invitation}
            />
        </View>
    );
}
