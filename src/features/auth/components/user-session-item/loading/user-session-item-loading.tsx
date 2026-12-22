// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder shaped like UserSessionItem, so nothing jumps when the devices arrive.
export function UserSessionItemLoading() {
    return (
        <View accessibilityRole="progressbar" className="flex-row items-center gap-3 px-4 py-3">
            <Skeleton className="size-10 rounded-lg" />

            <View className="flex-1 gap-1.5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3.5 w-40" />
                <Skeleton className="h-3.5 w-28" />
            </View>
        </View>
    );
}
