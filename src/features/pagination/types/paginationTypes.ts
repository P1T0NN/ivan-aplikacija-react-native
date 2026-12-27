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

// One slot of the page-number row: a page, or a gap ("…") between pages.
export type PaginationItem = number | "ellipsis";
