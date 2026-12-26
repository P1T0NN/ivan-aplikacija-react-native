// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARD_KEYS = [0, 1, 2];

// Placeholder cards for a list of sales, shaped like OrganizationMemberSaleCard (amount, then team and date).
export function SalesLoading() {
    return (
        <View>
            {SKELETON_CARD_KEYS.map((skeletonCardKey) => (
                <View
                    key={skeletonCardKey}
                    className="mx-5 mb-3 gap-3 rounded-2xl border border-border bg-card p-4"
                >
                    <Skeleton className="h-5 w-1/3" />
                    <View className="flex-row justify-between">
                        <Skeleton className="h-3 w-1/4" />
                        <Skeleton className="h-3 w-1/3" />
                    </View>
                </View>
            ))}
        </View>
    );
}
