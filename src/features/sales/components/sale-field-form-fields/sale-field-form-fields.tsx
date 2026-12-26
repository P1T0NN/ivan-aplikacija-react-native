// REACT NATIVE IMPORTS
import { Switch, View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { FormSelect } from "@/components/ui/custom-components/form/form-select";

// DATA
import { SALE_FIELD_TYPE_LABELS, SALE_FIELD_TYPES } from "@/features/sales/data/saleFieldTypeOptionsData";

// TYPES
import type { SaleFieldFormValues, SaleFieldType } from "@/features/sales/types/salesTypes";

type SaleFieldFormFieldsProps = {
    values: SaleFieldFormValues;
    onValueChange: <Key extends keyof SaleFieldFormValues>(key: Key, value: SaleFieldFormValues[Key]) => void;
    nameError?: string;
    // For a new field: the keyboard opens right away.
    autoFocusName?: boolean;
    disabled: boolean;
};

// The name, what can be typed into it, and whether it must be filled in. Used to create and to edit a sale field.
export function SaleFieldFormFields({
    values,
    onValueChange,
    nameError,
    autoFocusName = false,
    disabled,
}: SaleFieldFormFieldsProps) {
    const { t } = useTranslation();

    const typeOptions = SALE_FIELD_TYPES.map((saleFieldType) => ({
        value: saleFieldType,
        label: t(SALE_FIELD_TYPE_LABELS[saleFieldType]),
    }));

    const handleNameChange = (name: string) => {
        onValueChange("name", name);
    };

    const handleTypeChange = (type: SaleFieldType) => {
        onValueChange("type", type);
    };

    const handleRequiredChange = (isRequired: boolean) => {
        onValueChange("isOptional", !isRequired);
    };

    return (
        <View className="gap-6">
            <FormInput
                label={t("SalesFeature.SaleFieldFormFields.nameLabel")}
                error={nameError}
                className="h-11"
                value={values.name}
                onChangeText={handleNameChange}
                placeholder={t("SalesFeature.SaleFieldFormFields.namePlaceholder")}
                autoCapitalize="sentences"
                // Rust's limit.
                maxLength={40}
                autoFocus={autoFocusName}
                returnKeyType="done"
                editable={!disabled}
            />

            <FormSelect
                label={t("SalesFeature.SaleFieldFormFields.typeLabel")}
                options={typeOptions}
                value={values.type}
                onChange={handleTypeChange}
                disabled={disabled}
            />

            <View className="flex-row items-center gap-4">
                <View className="flex-1 gap-0.5">
                    <Text className="text-sm font-medium">{t("SalesFeature.SaleFieldFormFields.requiredLabel")}</Text>
                    <Text variant="muted">{t("SalesFeature.SaleFieldFormFields.requiredDescription")}</Text>
                </View>

                <Switch
                    accessibilityLabel={t("SalesFeature.SaleFieldFormFields.requiredLabel")}
                    value={!values.isOptional}
                    onValueChange={handleRequiredChange}
                    disabled={disabled}
                />
            </View>
        </View>
    );
}
