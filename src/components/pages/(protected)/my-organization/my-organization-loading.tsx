// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder shaped like the organization page (avatar, name, slug, badge, two cards), so nothing jumps on load.
export function MyOrganizationLoading() {
    return (
        <View className="gap-8">
            <View className="items-center gap-4 px-6 pb-2 pt-4">
                <Skeleton className="size-20 rounded-full" />
                <View className="items-center gap-2">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-28" />
                </View>
                <Skeleton className="h-5 w-16 rounded-full" />
            </View>

            <View className="gap-6 px-5">
                <Skeleton className="h-28 rounded-2xl" />
                <Skeleton className="h-44 rounded-2xl" />
            </View>
        </View>
    );
}
