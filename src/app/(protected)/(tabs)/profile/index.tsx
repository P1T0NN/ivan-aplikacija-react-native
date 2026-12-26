// REACT NATIVE IMPORTS
import { ScrollView } from "react-native";

// COMPONENTS
import { ProfileAccount } from "@/components/pages/(protected)/(tabs)/profile/index/profile-account";
import { ProfileDangerZone } from "@/components/pages/(protected)/(tabs)/profile/index/profile-danger-zone";
import { ProfileHeader } from "@/components/pages/(protected)/(tabs)/profile/index/profile-header";
import { ProfilePreferences } from "@/components/pages/(protected)/(tabs)/profile/index/profile-preferences";
import { ProfileSupport } from "@/components/pages/(protected)/(tabs)/profile/index/profile-support";
import { LogoutButton } from "@/features/auth/components/logout-button/logout-button";

// The Profile tab, laid out like iOS Settings: who is signed in (opens Edit profile), their account (sign-in methods,
// devices), preferences (appearance, language), support, sign out, and deleting the account last. Everything goes
// through Better Auth and the phone, so it asks Rust for nothing.
export default function ProfilePage() {
    return (
        // The scroll view must stay the screen's first native child: NativeTabs needs it.
        <ScrollView
            className="flex-1 bg-background"
            contentContainerClassName="gap-6 p-6"
            contentInsetAdjustmentBehavior="automatic"
        >
            <ProfileHeader />
            <ProfileAccount />
            <ProfilePreferences />
            <ProfileSupport />
            <LogoutButton />
            <ProfileDangerZone />
        </ScrollView>
    );
}
