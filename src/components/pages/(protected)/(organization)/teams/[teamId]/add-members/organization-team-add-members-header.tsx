// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { SearchInput } from "@/components/ui/custom-components/search-input/search-input";

type OrganizationTeamAddMembersHeaderProps = {
    search: string;
    onSearchChange: (search: string) => void;
};

// What this list is, and the search field. LegendListOffset's summary row ("12 people") follows. The "Add members"
// title is in the native header, declared by the page.
export function OrganizationTeamAddMembersHeader({
    search,
    onSearchChange,
}: OrganizationTeamAddMembersHeaderProps) {
    const { t } = useTranslation();

    return (
        <View className="gap-4 px-5 pb-1 pt-4">
            <Text variant="muted">
                {t("OrganizationTeamAddMembersPage.OrganizationTeamAddMembersHeader.description")}
            </Text>

            <SearchInput
                value={search}
                onChangeText={onSearchChange}
                placeholder={t(
                    "OrganizationTeamAddMembersPage.OrganizationTeamAddMembersHeader.searchPlaceholder",
                )}
                // Rust's limit: a longer search would be refused.
                maxLength={100}
            />
        </View>
    );
}
