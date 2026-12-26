// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// Placeholder shaped like ProfileHeader (avatar, name, email), while the session loads.
export function ProfileHeaderLoading() {
    return (
        <SectionCard className="flex-row items-center gap-4 p-4">
            <Skeleton className="size-16 rounded-full" />

            <View className="flex-1 gap-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-44" />
            </View>
        </SectionCard>
    );
}
