// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARD_KEYS = [0, 1, 2, 3, 4];

// Placeholder cards shaped like MyOrganizationMemberCard (avatar, three lines, role badge).
export function MyOrganizationMembersLoading() {
    return (
        <View>
            {SKELETON_CARD_KEYS.map((skeletonCardKey) => (
                <View
                    key={skeletonCardKey}
                    className="mx-5 mb-3 flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4"
                >
                    <Skeleton className="size-11 rounded-full" />
                    <View className="flex-1 gap-2">
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-3 w-2/3" />
                        <Skeleton className="h-2.5 w-1/3" />
                    </View>
                    <Skeleton className="h-5 w-14 rounded-full" />
                </View>
            ))}
        </View>
    );
}
