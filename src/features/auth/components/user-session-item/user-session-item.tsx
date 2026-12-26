// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { RevokeMySessionButton } from "@/features/auth/components/revoke-my-session-button/revoke-my-session-button";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { getSessionDevice } from "@/features/auth/utils/getSessionDevice";
import { formatShortDateTime } from "@/utils/formatShortDateTime";

// TYPES
import type { SymbolViewProps } from "expo-symbols";
import type { UserSession } from "@/features/auth/types/authTypes";

type UserSessionItemProps = {
    session: UserSession;
};

// One signed-in device: what it is, its IP address, when it was last used, and "Sign out" for the others.
export function UserSessionItem({ session }: UserSessionItemProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];

    const { data: currentSession } = authClient.useSession();

    // The device in the user's hand: a "This device" badge instead of "Sign out" (that's the button on Profile).
    const isThisDevice = session.id === currentSession?.session.id;
    const { platform, browser, isMobile } = getSessionDevice(session.userAgent);

    // "Chrome on Windows" for browsers, "iPhone app" for our app.
    const getDeviceLabel = () => {
        if (browser && platform)
            return t("AuthFeature.UserSessionItem.browserOnPlatform", { browser, platform });
        if (platform) return t("AuthFeature.UserSessionItem.nativeApp", { platform });

        return browser ?? t("AuthFeature.UserSessionItem.unknownDevice");
    };

    const deviceLabel = getDeviceLabel();
    const deviceIcon: SymbolViewProps["name"] = isMobile
        ? { ios: "iphone", android: "smartphone" }
        : { ios: "laptopcomputer", android: "laptop" };

    const ipAddressLabel = session.ipAddress ?? t("AuthFeature.UserSessionItem.unknownIp");
    const lastUsedLabel = formatShortDateTime(session.updatedAt, i18n.language);

    return (
        <View className="flex-row items-center gap-3 px-4 py-3">
            <View className="size-10 items-center justify-center rounded-lg bg-muted">
                <SymbolView name={deviceIcon} size={20} tintColor={theme.foreground} />
            </View>

            <View className="flex-1 gap-0.5">
                <Text className="font-medium" numberOfLines={1}>
                    {deviceLabel}
                </Text>

                <Text variant="muted" numberOfLines={1}>
                    {ipAddressLabel}
                </Text>

                <Text variant="muted" numberOfLines={1}>
                    {lastUsedLabel}
                </Text>
            </View>

            {isThisDevice ? (
                <Badge>
                    <Text>{t("AuthFeature.UserSessionItem.thisDevice")}</Text>
                </Badge>
            ) : (
                <RevokeMySessionButton sessionId={session.id} deviceLabel={deviceLabel} />
            )}
        </View>
    );
}
