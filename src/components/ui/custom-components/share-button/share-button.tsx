// REACT NATIVE IMPORTS
import { Share } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

type ShareButtonProps = {
    // The ready-to-send text, translated by the caller, e.g. "Join Acme Labs with the code K7QM4XPA".
    message: string;
    className?: string;
};

// "Share" with the platform's share icon: opens the system share sheet (Messages, WhatsApp, email, …) with `message`.
// Outline, since it sits next to a screen's main action rather than being it.
export function ShareButton({ message, className }: ShareButtonProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const handleShare = async () => {
        await Share.share({ message });
    };

    return (
        <Button variant="outline" className={className} onPress={handleShare}>
            <SymbolView
                name={{ ios: "square.and.arrow.up", android: "share" }}
                size={16}
                tintColor={theme.foreground}
            />
            <Text>{t("CustomComponents.ShareButton.share")}</Text>
        </Button>
    );
}
