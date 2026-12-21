// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// The "Owner" badge with a crown, the same everywhere an owner is shown (organization cards, member cards, heroes).
// Other roles get an outline badge with the role's name, which each screen sizes itself.
export function OrganizationOwnerBadge() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <Badge>
            <SymbolView
                name={{ ios: "crown.fill", android: "workspace_premium" }}
                size={12}
                tintColor={theme.primaryForeground}
            />
            <Text>{t("OrganizationsFeature.OrganizationOwnerBadge.owner")}</Text>
        </Badge>
    );
}
