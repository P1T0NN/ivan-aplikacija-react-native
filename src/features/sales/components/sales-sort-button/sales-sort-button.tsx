// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ChoiceSheetButton } from "@/components/ui/custom-components/choice-sheet-button/choice-sheet-button";

// DATA
import { SALES_SORT_OPTIONS } from "@/features/sales/data/salesOptionsData";

// TYPES
import type { SalesSort } from "@/features/sales/types/salesTypes";

type SalesSortButtonProps = {
    sort: SalesSort;
    onSortChange: (sort: SalesSort) => void;
};

// The sort button on the right of a sales list's summary row: newest, oldest, highest or lowest amount.
export function SalesSortButton({
    sort,
    onSortChange,
}: SalesSortButtonProps) {
    const { t } = useTranslation();

    const sortChoiceOptions = SALES_SORT_OPTIONS.map((sortOption) => ({
        value: sortOption.value,
        label: t(sortOption.label),
    }));
    const currentSortLabel =
        sortChoiceOptions.find((sortChoiceOption) => sortChoiceOption.value === sort)?.label ?? "";

    return (
        <ChoiceSheetButton
            icon={{ ios: "arrow.up.arrow.down", android: "swap_vert" }}
            title={t("SalesFeature.SalesSortButton.title")}
            options={sortChoiceOptions}
            value={sort}
            onChange={onSortChange}
            accessibilityLabel={t("SalesFeature.SalesSortButton.sortBy", {
                sort: currentSortLabel,
            })}
        />
    );
}
