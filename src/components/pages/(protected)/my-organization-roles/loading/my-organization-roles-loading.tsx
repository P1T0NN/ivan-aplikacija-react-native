// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARD_KEYS = [0, 1, 2];

// Placeholder cards shaped like MyOrganizationRoleCard (icon, name, badge).
export function MyOrganizationRolesLoading() {
    return (
        <View>
            {SKELETON_CARD_KEYS.map((skeletonCardKey) => (
                <View
                    key={skeletonCardKey}
                    className="mx-5 mb-3 flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4"
                >
                    <Skeleton className="size-10 rounded-full" />
                    <Skeleton className="h-4 flex-1" />
                    <Skeleton className="h-5 w-14 rounded-full" />
                </View>
            ))}
        </View>
    );
}
