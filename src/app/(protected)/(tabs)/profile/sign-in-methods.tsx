// REACT NATIVE IMPORTS
import { ScrollView } from "react-native";

// COMPONENTS
import { ProfileSignInMethodsList } from "@/components/pages/(protected)/(tabs)/profile/sign-in-methods/profile-sign-in-methods-list";

// Sign-in methods, pushed from Profile: the emailed code, and connecting or disconnecting Google.
export default function ProfileSignInMethodsPage() {
    return (
        <ScrollView
            className="flex-1 bg-background"
            contentContainerClassName="gap-6 p-6"
            contentInsetAdjustmentBehavior="automatic"
        >
            <ProfileSignInMethodsList />
        </ScrollView>
    );
}
