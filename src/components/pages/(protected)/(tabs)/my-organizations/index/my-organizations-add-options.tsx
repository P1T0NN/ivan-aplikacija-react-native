// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { Href } from "expo-router";
import type { SymbolViewProps } from "expo-symbols";

type MyOrganizationsAddOptionsProps = {
    // Closes the sheet before moving to the chosen screen.
    close: () => void;
};

type AddOption = {
    href: Href;
    icon: SymbolViewProps["name"];
    title: string;
    description: string;
};

// Content of the "+" sheet in the Organizations header: create an organization, or join one with a code.
export function MyOrganizationsAddOptions({ close }: MyOrganizationsAddOptionsProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const addOptions: AddOption[] = [
        {
            href: "/my-organizations/create-organization",
            icon: { ios: "plus", android: "add" },
            title: t("MyOrganizationsPage.MyOrganizationsAddOptions.createTitle"),
            description: t("MyOrganizationsPage.MyOrganizationsAddOptions.createDescription"),
        },
        {
            href: "/my-organizations/join-organization",
            icon: { ios: "key", android: "key" },
            title: t("MyOrganizationsPage.MyOrganizationsAddOptions.joinTitle"),
            description: t("MyOrganizationsPage.MyOrganizationsAddOptions.joinDescription"),
        },
    ];

    return (
        <View className="gap-4">
            <Text variant="large">{t("MyOrganizationsPage.MyOrganizationsAddOptions.title")}</Text>

            <View>
                {addOptions.map((addOption, index) => {
                    const handleSelect = () => {
                        close();
                        router.push(addOption.href);
                    };

                    return (
                        <View key={addOption.title}>
                            {index > 0 && <Separator />}

                            <Pressable
                                accessibilityRole="button"
                                onPress={handleSelect}
                                className="flex-row items-center gap-3 py-3 active:opacity-70"
                            >
                                <View className="size-10 items-center justify-center rounded-full bg-muted">
                                    <SymbolView
                                        name={addOption.icon}
                                        size={18}
                                        tintColor={theme.foreground}
                                    />
                                </View>

                                <View className="flex-1 gap-0.5">
                                    <Text className="font-medium">{addOption.title}</Text>
                                    <Text variant="muted">{addOption.description}</Text>
                                </View>

                                <SymbolView
                                    name={{ ios: "chevron.right", android: "chevron_right" }}
                                    size={14}
                                    tintColor={theme.mutedForeground}
                                />
                            </Pressable>
                        </View>
                    );
                })}
            </View>
        </View>
    );
}
