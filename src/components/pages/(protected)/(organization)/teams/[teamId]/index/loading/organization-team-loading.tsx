// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder shaped like a team's page (hero, the leaderboard card, the members row), so nothing jumps on load.
export function OrganizationTeamLoading() {
    return (
        <View className="gap-6 p-6">
            <View className="gap-4">
                <View className="flex-row items-center gap-4">
                    <Skeleton className="size-16 rounded-2xl" />
                    <Skeleton className="h-8 w-1/2" />
                </View>
                <Skeleton className="h-4 w-3/4" />
            </View>
            <Skeleton className="h-16 rounded-xl" />
            <Skeleton className="h-12 rounded-xl" />
        </View>
    );
}
