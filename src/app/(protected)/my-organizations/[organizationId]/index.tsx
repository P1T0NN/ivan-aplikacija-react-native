// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// Placeholder for the organization's Home tab until the real screen is built. What the user's role is and what it
// lets them do is on the You tab (you.tsx).
export default function MyOrganizationPage() {
    const { t } = useTranslation();

    return (
        // collapsable={false}: NativeTabs needs a native view as the screen's first child.
        <View collapsable={false} className="flex-1 items-center justify-center bg-background px-6">
            <Text variant="h1" className="text-center">
                {t("MyOrganizationPage.title")}
            </Text>
        </View>
    );
}
