// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder for the latest sales on the organization's Home: their title and card.
export function OrganizationHomeLatestSalesLoading() {
    return (
        <View className="gap-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-96 rounded-xl" />
        </View>
    );
}
