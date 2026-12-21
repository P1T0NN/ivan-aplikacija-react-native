// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";

/** "──── or ────" between Google sign-in and the email form. */
export function AuthDivider() {
    const { t } = useTranslation();

    return (
        <View className="flex-row items-center gap-3">
            <Separator className="w-auto flex-1" />
            <Text variant="muted">{t("AuthFeature.AuthDivider.or")}</Text>
            <Separator className="w-auto flex-1" />
        </View>
    );
}
