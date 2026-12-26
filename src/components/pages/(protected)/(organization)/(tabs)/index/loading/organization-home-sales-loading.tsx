// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder for the sales on the organization's Home (the big card, then the latest sales), so nothing jumps on load.
export function OrganizationHomeSalesLoading() {
    return (
        <View className="gap-6">
            <Skeleton className="h-96 rounded-3xl" />

            <View className="gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-96 rounded-xl" />
            </View>
        </View>
    );
}
