// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARD_KEYS = [0, 1, 2];

// Placeholder cards shaped like OrganizationTeamAddMembersCard (avatar, name, "Add").
export function OrganizationTeamAddMembersLoading() {
    return (
        <View>
            {SKELETON_CARD_KEYS.map((skeletonCardKey) => (
                <View
                    key={skeletonCardKey}
                    className="mx-5 mb-3 flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4"
                >
                    <Skeleton className="size-11 rounded-full" />
                    <View className="flex-1">
                        <Skeleton className="h-4 w-1/2" />
                    </View>
                    <Skeleton className="h-9 w-14" />
                </View>
            ))}
        </View>
    );
}
