// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";

type AuthTitleProps = {
    // e.g. "Create your account"
    title: string;
    // e.g. "Join Company Name in a few seconds. No password needed."
    subtitle: string;
};

// The heading of the sign-in and sign-up forms. Part of the form, unlike AuthHeader (logo and name), so it
// goes away with the form once the link is sent.
export function AuthTitle({ title, subtitle }: AuthTitleProps) {
    return (
        <View className="gap-2">
            <Text variant="h3" className="text-center">
                {title}
            </Text>
            <Text className="text-center text-muted-foreground">{subtitle}</Text>
        </View>
    );
}
