// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { ProfileHeaderLoading } from "@/components/pages/(protected)/profile/loading/profile-header-loading";

// Top of the Profile tab, under the native "Profile" title: the signed-in user's large avatar (photo or initials),
// name and email, from the Better Auth session. Read-only: they're changed on Edit Profile. The session is already
// loaded when a signed-in screen shows, so the placeholder only covers a rare refresh.
export function ProfileHeader() {
    const { data: session } = authClient.useSession();

    const user = session?.user;

    if (!user) return <ProfileHeaderLoading />;

    // Better Auth leaves `image` out or null when the account has no photo.
    const userImage = user.image ?? null;

    return (
        <View className="items-center gap-4 px-6">
            {/* The same person avatar as on member pages: photo, or initials on a neutral circle. */}
            <OrganizationMemberAvatar name={user.name} image={userImage} size="large" />

            <View className="items-center gap-1">
                <Text className="text-center text-2xl font-bold tracking-tight" numberOfLines={2}>
                    {user.name}
                </Text>
                
                <Text variant="muted" className="text-center" numberOfLines={1}>
                    {user.email}
                </Text>
            </View>
        </View>
    );
}
