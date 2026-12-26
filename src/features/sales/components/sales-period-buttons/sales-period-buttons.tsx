// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { BottomSheetTrigger } from "@/components/ui/custom-components/bottom-sheet-trigger/bottom-sheet-trigger";
import { DateRangePicker } from "@/components/ui/custom-components/date-range-picker/date-range-picker";

// CONFIG
import { MAX_SALES_PERIOD_IN_DAYS } from "@/features/sales/config";

// DATA
import { SALES_PERIOD_PRESET_OPTIONS } from "@/features/sales/data/salesOptionsData";

// TYPES
import type { SalesPeriod } from "@/features/sales/types/salesTypes";

type SalesPeriodButtonsProps = {
    period: SalesPeriod;
    onPeriodChange: (period: SalesPeriod) => void;
};

// "Today", "7d", "30d", "90d" and "Custom", above a list of sales: always exactly one is filled in. Custom opens a calendar in a sheet, and only
// takes over once a period is applied there: closing the sheet keeps the one before.
export function SalesPeriodButtons({
    period,
    onPeriodChange,
}: SalesPeriodButtonsProps) {
    const { t } = useTranslation();

    const customRange = typeof period === "string" ? undefined : period;
    const customVariant = customRange ? "default" : "outline";

    return (
        <View className="flex-row flex-wrap gap-2">
            {SALES_PERIOD_PRESET_OPTIONS.map((presetOption) => {
                const isSelected = presetOption.value === period;
                const variant = isSelected ? "default" : "outline";

                const handleSelectPreset = () => {
                    onPeriodChange(presetOption.value);
                };

                return (
                    <Button
                        key={presetOption.value}
                        variant={variant}
                        size="sm"
                        className="grow rounded-full"
                        accessibilityState={{ selected: isSelected }}
                        onPress={handleSelectPreset}
                    >
                        <Text>{t(presetOption.label)}</Text>
                    </Button>
                );
            })}

            <BottomSheetTrigger
                trigger={<Text>{t("SalesFeature.SalesPeriodButtons.custom")}</Text>}
                triggerVariant={customVariant}
                triggerSize="sm"
                triggerClassName="grow rounded-full"
                triggerAccessibilityLabel={t("SalesFeature.SalesPeriodButtons.pickCustomPeriod")}
            >
                {(close) => (
                    <DateRangePicker
                        title={t("SalesFeature.SalesPeriodButtons.pickCustomPeriod")}
                        initialRange={customRange}
                        maxDays={MAX_SALES_PERIOD_IN_DAYS}
                        onApply={(range) => {
                            onPeriodChange(range);
                            close();
                        }}
                    />
                )}
            </BottomSheetTrigger>
        </View>
    );
}
