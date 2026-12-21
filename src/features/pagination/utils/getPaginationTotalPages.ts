// Page count from a total; at least 1, so an empty list still reads "Page 1 / 1".
export function getPaginationTotalPages(totalItems: number, limit: number) {
    return Math.max(1, Math.ceil(totalItems / limit));
}
