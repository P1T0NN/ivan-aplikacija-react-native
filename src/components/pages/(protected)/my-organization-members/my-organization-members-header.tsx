// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { SearchInput } from "@/components/ui/custom-components/search-input/search-input";
import { MyOrganizationMembersPendingAlert } from "@/components/pages/(protected)/my-organization-members/my-organization-members-pending-alert";

type MyOrganizationMembersHeaderProps = {
    // undefined while the organization loads: a placeholder line instead.
    organizationName: string | undefined;
    // The search field shows only with these (not when the user can't see the members at all).
    search?: string;
    onSearchChange?: (search: string) => void;
    // Show the card that opens the join requests and invitations (false while loading).
    hasPendingJoinRequests?: boolean;
    hasPendingInvitations?: boolean;
};

// Large "Members" title with the organization's name under it, so it's clear whose members these are, then a card
// when join requests or invitations are waiting, and the search field. LegendListOffset's summary row ("12 members ·
// Page 1 / 2", with the sort button) follows. The "+" to invite someone is in the native header, declared by the
// organization's layout.
export function MyOrganizationMembersHeader({
    organizationName,
    search,
    onSearchChange,
    hasPendingJoinRequests = false,
    hasPendingInvitations = false,
}: MyOrganizationMembersHeaderProps) {
    const { t } = useTranslation();

    return (
        <View className="gap-4 px-5 pb-1 pt-4">
            <View className="gap-1">
                <Text variant="h1" className="text-left">
                    {t("MyOrganizationMembersPage.MyOrganizationMembersHeader.title")}
                </Text>

                {organizationName === undefined ? (
                    <Skeleton className="h-4 w-32" />
                ) : (
                    <Text variant="muted" className="text-base" numberOfLines={1}>
                        {organizationName}
                    </Text>
                )}
            </View>

            <MyOrganizationMembersPendingAlert
                hasPendingJoinRequests={hasPendingJoinRequests}
                hasPendingInvitations={hasPendingInvitations}
            />

            {search !== undefined && onSearchChange && (
                <SearchInput
                    value={search}
                    onChangeText={onSearchChange}
                    placeholder={t(
                        "MyOrganizationMembersPage.MyOrganizationMembersHeader.searchPlaceholder",
                    )}
                    // Rust's limit: a longer search would be refused.
                    maxLength={100}
                    autoCapitalize="none"
                    autoCorrect={false}
                    returnKeyType="search"
                />
            )}
        </View>
    );
}
