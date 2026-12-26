// REACT IMPORTS
import { useState } from "react";

// HOOKS
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

type UsePaginationOptions<Filters, Sort> = {
    // What the list starts with, and what clearFilters goes back to.
    filters?: Filters;
    sort?: Sort;
};

// The state of an offset-paginated list. Take only what the list has:
//
//   const { page, setPage } = usePagination();
//   const { page, setPage, search, setSearch, queryInput } = usePagination();
//   const { page, setPage, sort, setSort, queryInput } = usePagination({ sort: DEFAULT_SORT });
//
// Changing the search, filters or sort goes back to page 1, since the old page number may not exist (or show different
// rows) in the new results.
// `search` is what the field shows, on every keystroke. `queryInput` is for both the useQuery key and the fetch: its
// search only changes once typing pauses, so Rust isn't asked on every letter.
export function usePagination<Filters = undefined, Sort extends string | undefined = undefined>({
    filters: defaultFilters,
    sort: defaultSort,
}: UsePaginationOptions<Filters, Sort> = {}) {
    const [page, setPage] = useState(1);
    const [search, setSearchState] = useState("");
    
    // SAFETY: when `filters` or `sort` is left out, its type defaults to undefined, which is also its value.
    const [filters, setFiltersState] = useState(defaultFilters as Filters);
    const [sort, setSortState] = useState(defaultSort as Sort);

    const debouncedSearch = useDebouncedValue(search);

    function setSearch(nextSearch: string) {
        setSearchState(nextSearch);
        setPage(1);
    }

    function setFilters(nextFilters: Filters) {
        setFiltersState(() => nextFilters);
        setPage(1);
    }

    function setSort(nextSort: Sort) {
        setSortState(nextSort);
        setPage(1);
    }

    // Back to the defaults ("no filter"); search and sort stay as they are.
    function clearFilters() {
        setFilters(defaultFilters as Filters);
    }

    return {
        page,
        setPage,
        search,
        setSearch,
        filters,
        setFilters,
        clearFilters,
        sort,
        setSort,
        queryInput: { page, search: debouncedSearch, filters, sort },
    };
}
