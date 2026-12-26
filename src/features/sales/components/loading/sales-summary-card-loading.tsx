// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder for the numbers in SalesSummaryCard (the total, its comparison, then how many sales), inside the card itself.
export function SalesSummaryCardLoading() {
    return (
        <View className="gap-2 pt-1">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-4 w-20" />
        </View>
    );
}
