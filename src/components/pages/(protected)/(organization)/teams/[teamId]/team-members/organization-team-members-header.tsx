// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { SearchInput } from "@/components/ui/custom-components/search-input/search-input";

type OrganizationTeamMembersHeaderProps = {
    search: string;
    onSearchChange: (search: string) => void;
};

// The search field above a team's members. By name only: this list has no emails. LegendListOffset's summary row ("12
// members") follows.
export function OrganizationTeamMembersHeader({
    search,
    onSearchChange,
}: OrganizationTeamMembersHeaderProps) {
    const { t } = useTranslation();

    return (
        <View className="px-5 pb-1 pt-4">
            <SearchInput
                value={search}
                onChangeText={onSearchChange}
                placeholder={t("OrganizationTeamMembersPage.OrganizationTeamMembersHeader.searchPlaceholder")}
                // Rust's limit: a longer search would be refused.
                maxLength={100}
            />
        </View>
    );
}
