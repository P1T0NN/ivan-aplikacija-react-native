// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";

type HomeHeadingProps = {
    title: string;
    description?: string;
};

// What comes next on the app's Home, in large letters.
export function HomeHeading({ title, description }: HomeHeadingProps) {
    return (
        <View className="gap-2 px-5">
            <Text variant="h2" className="border-0 pb-0 text-[34px] font-extrabold leading-[38px] tracking-tighter">
                {title}
            </Text>

            {description !== undefined && <Text className="text-muted-foreground">{description}</Text>}
        </View>
    );
}
