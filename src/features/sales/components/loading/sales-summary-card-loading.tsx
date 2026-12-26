// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder for the numbers in SalesSummaryCard (the total, its comparison, then how many sales and
// their average), inside the card itself. See-through, because the card is colored.
export function SalesSummaryCardLoading() {
    return (
        <View className="gap-5">
            <View className="gap-2">
                <Skeleton className="h-12 w-56 bg-foreground/10" />
                <Skeleton className="h-7 w-48 bg-foreground/10" />
            </View>

            <View className="flex-row gap-8">
                <Skeleton className="h-12 w-14 bg-foreground/10" />
                <Skeleton className="h-12 w-28 bg-foreground/10" />
            </View>
        </View>
    );
}
