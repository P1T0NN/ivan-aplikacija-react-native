// REACT NATIVE IMPORTS
import { View } from "react-native";

// CONFIG
import { COMPANY_DATA } from "@/config";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { Logo } from "@/components/ui/custom-components/logo/logo";

/** Company logo and name, shown at the top of the sign-in and sign-up screens. */
export function AuthHeader() {
    return (
        <View className="items-center gap-3">
            <Logo className="size-16" />
            <Text variant="large">{COMPANY_DATA.NAME}</Text>
        </View>
    );
}
