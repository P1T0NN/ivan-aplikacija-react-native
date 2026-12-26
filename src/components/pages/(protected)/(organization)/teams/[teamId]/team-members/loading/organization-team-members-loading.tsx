// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARD_KEYS = [0, 1, 2];

// Placeholder cards shaped like OrganizationTeamMemberCard (avatar, name, joined date).
export function OrganizationTeamMembersLoading() {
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
                        <Skeleton className="h-2.5 w-1/3" />
                    </View>
                </View>
            ))}
        </View>
    );
}
