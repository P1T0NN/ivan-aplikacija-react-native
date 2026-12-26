// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { ProfileHeaderLoading } from "@/components/pages/(protected)/(tabs)/profile/index/loading/profile-header-loading";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// The card at the top of the Profile tab: the signed-in user's avatar, name, email and "Verified" badge, from the
// Better Auth session. Tapping it opens Edit profile. The session is already loaded when a signed-in screen shows, so
// the placeholder only covers a rare refresh.
export function ProfileHeader() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const { data: session } = authClient.useSession();

    const user = session?.user;

    const handleEditProfile = () => {
        router.push("/profile/edit-profile");
    };

    if (!user) return <ProfileHeaderLoading />;

    // Better Auth leaves `image` out or null when the account has no photo.
    const userImage = user.image ?? null;
    // Someone who signed up on the login screen has no name yet: their email takes its place.
    const displayName = user.name || user.email;

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityHint={t("ProfilePage.ProfileHeader.editProfile")}
            onPress={handleEditProfile}
            className="active:opacity-70"
        >
            <SectionCard className="flex-row items-center gap-4 p-4">
                <OrganizationMemberAvatar name={displayName} image={userImage} size="medium" />

                <View className="flex-1 gap-1">
                    <Text variant="large" numberOfLines={1}>
                        {displayName}
                    </Text>

                    {user.name && (
                        <Text variant="muted" numberOfLines={1}>
                            {user.email}
                        </Text>
                    )}

                    {user.emailVerified && (
                        <View className="flex-row">
                            <Badge variant="outline">
                                <Text>{t("ProfilePage.ProfileHeader.verified")}</Text>
                            </Badge>
                        </View>
                    )}
                </View>

                <SymbolView
                    name={{ ios: "chevron.right", android: "chevron_right" }}
                    size={14}
                    tintColor={theme.mutedForeground}
                />
            </SectionCard>
        </Pressable>
    );
}
