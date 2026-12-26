// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { LeaderboardContenderType } from "@/features/leaderboards/types/leaderboardsTypes";

const SKELETON_CARD_KEYS = [0, 1, 2];

type LeaderboardLoadingProps = {
    // Only page 1 starts with the podium.
    hasPodium: boolean;
    contenderType: LeaderboardContenderType;
};

// Placeholders shaped like the podium and the cards under it (place, avatar, name, score).
export function LeaderboardLoading({ hasPodium, contenderType }: LeaderboardLoadingProps) {
    return (
        <View className="pt-1">
            {hasPodium && <Skeleton className="mx-5 mb-4 h-80 rounded-3xl" />}

            {SKELETON_CARD_KEYS.map((skeletonCardKey) => (
                <View
                    key={skeletonCardKey}
                    className="mx-5 mb-2 flex-row items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3"
                >
                    <Skeleton className="size-8 rounded-full" />
                    <Skeleton className={cn("size-11 rounded-full", contenderType === "team" && "rounded-xl")} />
                    <View className="flex-1">
                        <Skeleton className="h-4 w-2/3" />
                    </View>
                    <Skeleton className="h-4 w-16" />
                </View>
            ))}
        </View>
    );
}
