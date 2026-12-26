// REACT NATIVE IMPORTS
import { ScrollView } from "react-native";

// COMPONENTS
import { ProfileDevicesList } from "@/components/pages/(protected)/(tabs)/profile/devices/profile-devices-list";

// Devices, pushed from Profile: where the user is signed in, and signing out of the other devices.
export default function ProfileDevicesPage() {
    return (
        <ScrollView
            className="flex-1 bg-background"
            contentContainerClassName="gap-6 p-6"
            contentInsetAdjustmentBehavior="automatic"
        >
            <ProfileDevicesList />
        </ScrollView>
    );
}
