// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { LeaderboardContenderType } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardPodiumEmptyPlaceProps = {
    rank: number;
    contenderType: LeaderboardContenderType;
};

// Lower than the winners' blocks, which carry a name and a score too.
const BLOCK_HEIGHT_CLASSES: Record<number, string> = { 1: "h-24", 2: "h-16", 3: "h-12" };

// A place on the podium nobody has yet: a dashed outline of the avatar (round for people, square for teams) on a gray block.
export function LeaderboardPodiumEmptyPlace({
    rank,
    contenderType,
}: LeaderboardPodiumEmptyPlaceProps) {
    return (
        <View className="max-w-36 flex-1 items-center gap-3">
            <View
                className={cn(
                    "size-12 rounded-full border-2 border-dashed border-muted-foreground/40",
                    contenderType === "team" && "rounded-xl",
                )}
            />

            <View className={cn("w-full items-center rounded-t-2xl bg-muted pt-2", BLOCK_HEIGHT_CLASSES[rank])}>
                <Text className="text-2xl font-black text-muted-foreground">{rank}</Text>
            </View>
        </View>
    );
}
