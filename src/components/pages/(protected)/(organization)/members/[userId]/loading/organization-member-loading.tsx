// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";

// Placeholder shaped like a member's page (large avatar, name, email, badge, details card), so nothing jumps on load.
export function OrganizationMemberLoading() {
    return (
        <View className="gap-8">
            <View className="items-center gap-4 px-6 pb-2 pt-4">
                <Skeleton className="size-24 rounded-full" />
                <View className="items-center gap-2">
                    <Skeleton className="h-6 w-44" />
                    <Skeleton className="h-4 w-52" />
                </View>
                <Skeleton className="h-5 w-20 rounded-full" />
            </View>

            <View className="px-5">
                <Skeleton className="h-40 rounded-2xl" />
            </View>
        </View>
    );
}
