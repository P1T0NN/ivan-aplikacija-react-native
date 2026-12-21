// REACT IMPORTS
import { useState } from "react";

// State for an offset-paginated list with search, filters and sort. Changing any of them goes back to
// page 1, since the old page number may not exist (or show different rows) in the new results.
// Use `queryInput` for both the useQuery key and the fetch; pass `page`/`setPage` to LegendListOffset.
export function usePagination<Filters, Sort extends string>(
    defaultFilters: Filters,
    defaultSort: Sort,
) {
    const [search, setSearchState] = useState("");
    const [filters, setFiltersState] = useState<Filters>(defaultFilters);
    const [sort, setSortState] = useState<Sort>(defaultSort);
    const [page, setPage] = useState(1);

    function setSearch(nextSearch: string) {
        setSearchState(nextSearch);
        setPage(1);
    }

    function setFilters(nextFilters: Filters) {
        setFiltersState(nextFilters);
        setPage(1);
    }

    function setSort(nextSort: Sort) {
        setSortState(nextSort);
        setPage(1);
    }

    // Back to the defaults ("no filter"); search and sort stay as they are.
    function clearFilters() {
        setFilters(defaultFilters);
    }

    return {
        search,
        setSearch,
        filters,
        setFilters,
        clearFilters,
        sort,
        setSort,
        page,
        setPage,
        queryInput: { page, search, filters, sort },
    };
}
