// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

type RecordSaleButtonProps = {
    // The organization it's shown in, so the page starts with it. Left out on the app's Home.
    organizationId?: string;
};

// Opens "Record a sale". On the app's Home and on an organization's Home.
export function RecordSaleButton({ organizationId }: RecordSaleButtonProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const handleOpenRecordSale = () => {
        router.push({ pathname: "/record-sale", params: { organizationId } });
    };

    return (
        <Button size="lg" onPress={handleOpenRecordSale}>
            <SymbolView
                name={{ ios: "plus", android: "add" }}
                size={18}
                tintColor={theme.primaryForeground}
            />
            <Text>{t("SalesFeature.RecordSaleButton.recordSale")}</Text>
        </Button>
    );
}
