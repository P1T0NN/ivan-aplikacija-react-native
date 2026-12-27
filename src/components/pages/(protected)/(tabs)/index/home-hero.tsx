// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { HomeHeroLogo } from "@/components/pages/(protected)/(tabs)/index/home-hero-logo";
import { RecordSaleButton } from "@/features/sales/components/record-sale-button/record-sale-button";

// The top of the app's Home: the logo as large as a poster, running off the edge of the screen, with what the app is about
// under it and the real "Record a sale", which most people open the app for.
export function HomeHero() {
    const { t } = useTranslation();

    const { data: session } = authClient.useSession();

    // Someone who signed up on the login screen has no name yet.
    const firstName = session?.user.name.trim().split(" ")[0];

    return (
        <View className="android:pt-safe px-5 pb-8">
            {/* Starts 600 above the page, so it's the same color under iOS's status bar and when it's pulled down. */}
            <View className="absolute inset-x-0 -top-[600px] bottom-0 overflow-hidden rounded-b-[40px] bg-accent">
                <HomeHeroLogo />
            </View>

            <View className="gap-5 pt-64">
                <View className="gap-3">
                    {Boolean(firstName) && (
                        <Text className="font-semibold">{t("HomePage.HomeHero.greeting", { name: firstName })}</Text>
                    )}
                    <Text variant="h1" className="text-left text-[52px] font-black leading-[52px] tracking-tighter">
                        {t("HomePage.HomeHero.title")}
                    </Text>
                    <Text className="text-lg text-foreground/80">{t("HomePage.HomeHero.description")}</Text>
                </View>

                <RecordSaleButton />
            </View>
        </View>
    );
}
