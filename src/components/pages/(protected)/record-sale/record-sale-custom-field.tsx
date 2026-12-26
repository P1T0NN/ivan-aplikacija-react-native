// LIBRARIES
import { useTranslation } from "react-i18next";

// CONFIG
import { MAX_SALE_FIELD_ANSWER_LENGTH } from "@/features/sales/config";

// COMPONENTS
import { FormInput } from "@/components/ui/custom-components/form/form-input";

// DATA
import { SALE_FIELD_TYPE_PLACEHOLDERS } from "@/features/sales/data/saleFieldTypeOptionsData";

// TYPES
import type { SaleField } from "@/features/sales/types/salesTypes";

type RecordSaleCustomFieldProps = {
    saleField: SaleField;
    answer: string;
    onAnswerChange: (saleFieldId: string, answer: string) => void;
    error?: string;
    disabled: boolean;
};

// One of the organization's own fields on "Record a sale". "(optional)" after its name when it may stay blank, a
// placeholder saying what can be typed, and the number keyboard when it only takes digits.
export function RecordSaleCustomField({
    saleField,
    answer,
    onAnswerChange,
    error,
    disabled,
}: RecordSaleCustomFieldProps) {
    const { t } = useTranslation();

    const fieldLabel = saleField.isOptional
        ? t("RecordSalePage.RecordSaleCustomField.optionalLabel", { fieldName: saleField.name })
        : saleField.name;
    const keyboardType = saleField.type === "number" ? "number-pad" : "default";

    const handleChangeAnswer = (nextAnswer: string) => {
        onAnswerChange(saleField.id, nextAnswer);
    };

    return (
        <FormInput
            label={fieldLabel}
            error={error}
            className="h-11"
            value={answer}
            onChangeText={handleChangeAnswer}
            placeholder={t(SALE_FIELD_TYPE_PLACEHOLDERS[saleField.type])}
            keyboardType={keyboardType}
            maxLength={MAX_SALE_FIELD_ANSWER_LENGTH}
            returnKeyType="done"
            editable={!disabled}
        />
    );
}
