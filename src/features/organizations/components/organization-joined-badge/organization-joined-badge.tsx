// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";

// The "Joined" badge on something in the organization the signed-in user is part of, such as a team.
export function OrganizationJoinedBadge() {
    const { t } = useTranslation();

    return (
        <Badge variant="secondary">
            <Text>{t("OrganizationsFeature.OrganizationJoinedBadge.joined")}</Text>
        </Badge>
    );
}
