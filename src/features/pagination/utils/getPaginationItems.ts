// TYPES
import type { PaginationItem } from "@/features/pagination/types/paginationTypes";

// Page buttons to show: first and last page always, the current page with `siblings` neighbours,
// and "ellipsis" where pages are skipped. Always the same number of slots (2 * siblings + 5), so the
// row doesn't change width while paging, and an ellipsis never hides just one page.
// 20 pages, page 10 → [1, "ellipsis", 9, 10, 11, "ellipsis", 20]
export function getPaginationItems(
    page: number,
    totalPages: number,
    siblings = 1,
): PaginationItem[] {
    const slots = 2 * siblings + 5;

    if (totalPages <= slots) {
        return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    // The middle window slides with the current page but stays clear of the first/last two slots.
    const windowStart = Math.max(Math.min(page - siblings, totalPages - 2 * siblings - 2), 3);
    const windowEnd = Math.min(Math.max(page + siblings, 2 * siblings + 3), totalPages - 2);

    const window = Array.from(
        { length: windowEnd - windowStart + 1 },
        (_, index) => windowStart + index,
    );

    const startGap: PaginationItem = windowStart > 3 ? "ellipsis" : 2;
    const endGap: PaginationItem = windowEnd < totalPages - 2 ? "ellipsis" : totalPages - 1;

    return [1, startGap, ...window, endGap, totalPages];
}
