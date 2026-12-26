// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARD_KEYS = [0, 1, 2];

// Placeholder cards shaped like OrganizationTeamCard (color side, name, description, member count and lead).
export function OrganizationTeamsLoading() {
    return (
        <View>
            {SKELETON_CARD_KEYS.map((skeletonCardKey) => (
                <View
                    key={skeletonCardKey}
                    className="mx-5 mb-3 flex-row overflow-hidden rounded-2xl border border-border bg-card"
                >
                    <Skeleton className="w-20 self-stretch rounded-none" />
                    <View className="min-h-20 flex-1 justify-center gap-2 p-4">
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-3 w-2/3" />
                        <Skeleton className="h-2.5 w-1/3" />
                    </View>
                </View>
            ))}
        </View>
    );
}
