// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARD_COUNT = 4;
const SKELETON_CARD_KEYS = Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => index);

// Placeholder cards shaped like MyOrganizationCard (avatar, name, slug, role), so nothing jumps when the list arrives.
export function MyOrganizationsLoading() {
    return (
        <View>
            {SKELETON_CARD_KEYS.map((skeletonCardKey) => (
                <View
                    key={skeletonCardKey}
                    className="mx-5 mb-3 flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4"
                >
                    <Skeleton className="size-12 rounded-full" />

                    <View className="flex-1 gap-2">
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-3 w-1/3" />
                    </View>

                    <Skeleton className="h-5 w-16 rounded-full" />
                </View>
            ))}
        </View>
    );
}
