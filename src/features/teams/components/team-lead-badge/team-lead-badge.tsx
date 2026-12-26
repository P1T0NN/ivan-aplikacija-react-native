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

// The "Lead" badge with a star, for the member who leads a team. Quieter than the organization's "Owner" badge, so the
// two aren't mixed up.
export function TeamLeadBadge() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <Badge variant="secondary">
            <SymbolView
                name={{ ios: "star.fill", android: "star" }}
                size={12}
                tintColor={theme.secondaryForeground}
            />
            <Text>{t("TeamsFeature.TeamLeadBadge.lead")}</Text>
        </Badge>
    );
}
