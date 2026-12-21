export type OffsetPaginatedResult<Item> = {
    mode: "offset";
    items: Item[];
    page: number;
    limit: number;
    // null means there is no next page. Previous page is page - 1 when page > 1.
    nextPage: number | null;
    // Only when requested. Page count is Math.ceil(totalItems / limit).
    totalItems?: number;
};

export type CursorPaginatedResult<Item> = {
    mode: "cursor";
    items: Item[];
    limit: number;
    // null means there is no next page. Don't infer it from items.length.
    nextCursor: string | null;
    // Only when requested.
    totalItems?: number;
    // false means the count reached its cap; show totalItems followed by "+".
    totalItemsExact?: boolean;
};

// One slot of the page-number row: a page, or a gap ("…") between pages.
export type PaginationItem = number | "ellipsis";
