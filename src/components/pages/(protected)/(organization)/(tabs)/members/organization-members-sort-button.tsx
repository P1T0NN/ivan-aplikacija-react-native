// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ChoiceSheetButton } from "@/components/ui/custom-components/choice-sheet-button/choice-sheet-button";

// DATA
import { ORGANIZATION_MEMBERS_SORT_OPTIONS } from "@/features/organizations/data/organizationMembersSortOptionsData";

// TYPES
import type { OrganizationMembersSort } from "@/features/organizations/types/organizationsTypes";

type OrganizationMembersSortButtonProps = {
    sort: OrganizationMembersSort;
    onSortChange: (sort: OrganizationMembersSort) => void;
};

// The sort button on the right of the members summary row: shows the current order, and opens a sheet to pick another.
// The list then goes back to page 1 (usePagination).
export function OrganizationMembersSortButton({ sort, onSortChange }: OrganizationMembersSortButtonProps) {
    const { t } = useTranslation();

    const sortChoiceOptions = ORGANIZATION_MEMBERS_SORT_OPTIONS.map((sortOption) => ({
        value: sortOption.value,
        label: t(sortOption.label),
    }));
    const currentSortLabel =
        sortChoiceOptions.find((sortChoiceOption) => sortChoiceOption.value === sort)?.label ?? "";

    return (
        <ChoiceSheetButton
            icon={{ ios: "arrow.up.arrow.down", android: "swap_vert" }}
            title={t("OrganizationMembersPage.OrganizationMembersSortButton.title")}
            options={sortChoiceOptions}
            value={sort}
            onChange={onSortChange}
            accessibilityLabel={t("OrganizationMembersPage.OrganizationMembersSortButton.sortBy", {
                sort: currentSortLabel,
            })}
        />
    );
}
