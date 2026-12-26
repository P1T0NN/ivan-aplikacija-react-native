// REACT IMPORTS
import { useState } from "react";

// COMPONENTS
import { ControlledBottomSheet } from "@/components/ui/custom-components/controlled-bottom-sheet/controlled-bottom-sheet";
import { SaleSheetActions } from "@/features/sales/components/sale-sheet/sale-sheet-actions";

// TYPES
import type { SaleSheetSale } from "@/features/sales/types/salesTypes";

type SaleSheetProps = {
    // Whose actions to show; null closes the sheet.
    sale: SaleSheetSale | null;
    onClose: () => void;
};

// The one sheet of a list of sales, opened by tapping a sale: what the user can do with it.
// One for the whole list, not one per card: deleting a sale removes its card, and a sheet inside it would go with it
// while still closing.
export function SaleSheet({ sale, onClose }: SaleSheetProps) {
    const [previousSale, setPreviousSale] = useState(sale);
    // Kept while the sheet closes, so it doesn't go blank on the way.
    const [shownSale, setShownSale] = useState(sale);
    // Counts the openings, as the content's key: each one starts fresh, not on the last "Are you sure?" or its error.
    const [openCount, setOpenCount] = useState(0);

    const isOpen = sale !== null;

    if (sale !== previousSale) {
        setPreviousSale(sale);

        if (sale) {
            setShownSale(sale);
            setOpenCount(openCount + 1);
        }
    }

    return (
        <ControlledBottomSheet isOpen={isOpen} onClose={onClose}>
            {shownSale && <SaleSheetActions key={openCount} sale={shownSale} onClose={onClose} />}
        </ControlledBottomSheet>
    );
}
