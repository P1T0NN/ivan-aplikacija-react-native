// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// DATA
import { SALE_FIELD_TYPE_LABELS } from "@/features/sales/data/saleFieldTypeOptionsData";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// TYPES
import type { SaleField } from "@/features/sales/types/salesTypes";

type OrganizationSaleFieldCardProps = {
    saleField: SaleField;
    // Its place in the list, and the last place.
    index: number;
    lastIndex: number;
    onMove: (fromIndex: number, toIndex: number) => void;
    // While the order is being saved.
    disabled: boolean;
};

// One custom field: its name, what can be typed into it, and a "Required" badge. Tapping it opens the field to edit or
// delete; the arrows on the right move it one place up or down.
export function OrganizationSaleFieldCard({
    saleField,
    index,
    lastIndex,
    onMove,
    disabled,
}: OrganizationSaleFieldCardProps) {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    const { id: organizationId } = useCurrentOrganization();

    const isUpDisabled = disabled || index === 0;
    const isDownDisabled = disabled || index === lastIndex;

    const handleOpenField = () => {
        router.push({
            pathname: "/[organizationId]/sale-fields/[fieldId]",
            params: { organizationId, fieldId: saleField.id },
        });
    };

    const handleMoveUp = () => {
        onMove(index, index - 1);
    };

    const handleMoveDown = () => {
        onMove(index, index + 1);
    };

    return (
        <View className="flex-row items-center rounded-2xl border border-border bg-card pr-2">
            <Pressable
                accessibilityRole="button"
                disabled={disabled}
                onPress={handleOpenField}
                className="flex-1 gap-1 py-4 pl-4 active:opacity-70"
            >
                <View className="flex-row items-center gap-2">
                    <Text className="shrink font-semibold" numberOfLines={1}>
                        {saleField.name}
                    </Text>

                    {!saleField.isOptional && (
                        <Badge variant="secondary">
                            <Text>{t("OrganizationSaleFieldsPage.OrganizationSaleFieldCard.required")}</Text>
                        </Badge>
                    )}
                </View>

                <Text variant="muted">{t(SALE_FIELD_TYPE_LABELS[saleField.type])}</Text>
            </Pressable>

            <View className="flex-row">
                <Button
                    variant="ghost"
                    size="icon"
                    accessibilityLabel={t("OrganizationSaleFieldsPage.OrganizationSaleFieldCard.moveUp", { fieldName: saleField.name })}
                    disabled={isUpDisabled}
                    onPress={handleMoveUp}
                >
                    <SymbolView
                        name={{ ios: "chevron.up", android: "keyboard_arrow_up" }}
                        size={16}
                        tintColor={theme.foreground}
                    />
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    accessibilityLabel={t("OrganizationSaleFieldsPage.OrganizationSaleFieldCard.moveDown", { fieldName: saleField.name })}
                    disabled={isDownDisabled}
                    onPress={handleMoveDown}
                >
                    <SymbolView
                        name={{ ios: "chevron.down", android: "keyboard_arrow_down" }}
                        size={16}
                        tintColor={theme.foreground}
                    />
                </Button>
            </View>
        </View>
    );
}
