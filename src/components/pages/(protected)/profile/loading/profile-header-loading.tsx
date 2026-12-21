// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder shaped like ProfileHeader (large avatar, name, email), while the session loads.
export function ProfileHeaderLoading() {
    return (
        <View className="items-center gap-4 px-6">
            <Skeleton className="size-24 rounded-full" />
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-52" />
        </View>
    );
}
