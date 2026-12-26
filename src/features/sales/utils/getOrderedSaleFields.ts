// TYPES
import type { SaleField } from "@/features/sales/types/salesTypes";

// The fields in the order of `orderedIds`. As they are when nothing was moved (null), or when the ids aren't exactly these
// fields anymore: one was added or deleted since, and an order without it can't be saved.
export function getOrderedSaleFields(saleFields: SaleField[], orderedIds: string[] | null): SaleField[] {
    if (orderedIds === null || orderedIds.length !== saleFields.length) return saleFields;

    const orderedFields = orderedIds.flatMap(
        (orderedId) => saleFields.find((saleField) => saleField.id === orderedId) ?? [],
    );

    return orderedFields.length === saleFields.length ? orderedFields : saleFields;
}
