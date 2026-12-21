// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { BottomSheetTrigger } from "@/components/ui/custom-components/bottom-sheet-trigger/bottom-sheet-trigger";
import { ChoiceList } from "@/components/ui/custom-components/choice-list/choice-list";

// DATA
import { ORGANIZATION_MEMBERS_SORT_OPTIONS } from "@/features/organizations/data/organizationMembersSortOptionsData";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { OrganizationMembersSort } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationMembersSortProps = {
    sort: OrganizationMembersSort;
    onSortChange: (sort: OrganizationMembersSort) => void;
};

// The sort button on the right of the members summary row: shows the current order, and opens a sheet to pick
// another (ChoiceList). Picking one closes the sheet; the list goes back to page 1 (usePagination).
export function MyOrganizationMembersSort({ sort, onSortChange }: MyOrganizationMembersSortProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const sortChoiceOptions = ORGANIZATION_MEMBERS_SORT_OPTIONS.map((sortOption) => ({
        value: sortOption.value,
        label: t(sortOption.label),
    }));
    const currentSortLabel =
        sortChoiceOptions.find((sortChoiceOption) => sortChoiceOption.value === sort)?.label ?? "";

    return (
        <BottomSheetTrigger
            trigger={
                <>
                    <SymbolView
                        name={{ ios: "arrow.up.arrow.down", android: "swap_vert" }}
                        size={14}
                        tintColor={theme.foreground}
                    />
                    <Text>{currentSortLabel}</Text>
                </>
            }
            triggerSize="sm"
            triggerClassName="rounded-full"
            triggerAccessibilityLabel={t(
                "MyOrganizationMembersPage.MyOrganizationMembersSort.sortBy",
                { sort: currentSortLabel },
            )}
        >
            {(close) => (
                <ChoiceList
                    title={t("MyOrganizationMembersPage.MyOrganizationMembersSort.title")}
                    options={sortChoiceOptions}
                    value={sort}
                    onChange={(nextSort) => {
                        onSortChange(nextSort);
                        close();
                    }}
                />
            )}
        </BottomSheetTrigger>
    );
}
