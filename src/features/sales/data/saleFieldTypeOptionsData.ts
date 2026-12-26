// TYPES
import type { SaleFieldType } from "@/features/sales/types/salesTypes";

// What a custom field can accept, each with a translation key.
export const SALE_FIELD_TYPE_LABELS = {
    any: "SalesData.fieldTypeAny",
    text: "SalesData.fieldTypeText",
    number: "SalesData.fieldTypeNumber",
} as const satisfies Record<SaleFieldType, `SalesData.${string}`>;

// The placeholder of a field on "Record a sale": what can be typed into it.
export const SALE_FIELD_TYPE_PLACEHOLDERS = {
    any: "SalesData.fieldPlaceholderAny",
    text: "SalesData.fieldPlaceholderText",
    number: "SalesData.fieldPlaceholderNumber",
} as const satisfies Record<SaleFieldType, `SalesData.${string}`>;

// In the order they're offered.
export const SALE_FIELD_TYPES = ["any", "text", "number"] as const satisfies readonly SaleFieldType[];
