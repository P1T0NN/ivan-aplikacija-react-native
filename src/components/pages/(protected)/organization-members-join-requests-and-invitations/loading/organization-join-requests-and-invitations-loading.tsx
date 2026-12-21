// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARD_KEYS = [0, 1, 2];

// Placeholder cards shaped like a join request or invitation card (avatar, two lines, a button row), for either tab.
export function OrganizationJoinRequestsAndInvitationsLoading() {
    return (
        <View>
            {SKELETON_CARD_KEYS.map((skeletonCardKey) => (
                <View
                    key={skeletonCardKey}
                    className="mx-5 mb-3 gap-4 rounded-2xl border border-border bg-card p-4"
                >
                    <View className="flex-row items-center gap-3">
                        <Skeleton className="size-11 rounded-full" />
                        <View className="flex-1 gap-2">
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="h-3 w-1/2" />
                        </View>
                    </View>
                    <Skeleton className="h-10 rounded-md" />
                </View>
            ))}
        </View>
    );
}
