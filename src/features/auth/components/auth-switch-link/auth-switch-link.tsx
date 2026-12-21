// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { Link } from "expo-router";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// TYPES
import type { Href } from "expo-router";

type AuthSwitchLinkProps = {
    // The question, e.g. "Already have an account?"
    prompt: string;
    // The link text, e.g. "Sign in"
    actionLabel: string;
    // The other auth screen. Replaces this one, so going back doesn't bounce between login and register.
    href: Href;
};

// The line under the sign-in and sign-up forms that switches to the other one: "Already have an account? Sign in".
export function AuthSwitchLink({ prompt, actionLabel, href }: AuthSwitchLinkProps) {
    return (
        <View className="flex-row items-center justify-center gap-1">
            <Text className="text-muted-foreground">{prompt}</Text>
            <Link href={href} replace asChild>
                <Button variant="link" size="sm" className="h-auto px-0" hitSlop={8}>
                    <Text className="font-semibold">{actionLabel}</Text>
                </Button>
            </Link>
        </View>
    );
}
