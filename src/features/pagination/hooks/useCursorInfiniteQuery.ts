// LIBRARIES
import { useInfiniteQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// UTILS
import { getErrorMessageKey } from "@/features/errors/utils/getErrorMessageKey";

// TYPES
import type { QueryKey } from "@tanstack/react-query";
import type { CursorPaginatedResult } from "@/features/pagination/types/paginationTypes";

type UseCursorInfiniteQueryOptions<Item> = {
    // Include everything the list depends on (search, filters, sort), so changing them starts from page 1.
    queryKey: QueryKey;
    // Fetches one page from an API route that uses fetchCursorQuery. null = first page.
    queryFn: (cursor: string | null) => Promise<CursorPaginatedResult<Item>>;
};

// Infinite scroll over a cursor-paginated API route. Pass `items` to LegendList and `loadMore` to onEndReached.
export function useCursorInfiniteQuery<Item>({
    queryKey,
    queryFn,
}: UseCursorInfiniteQueryOptions<Item>) {
    const { t } = useTranslation();

    const query = useInfiniteQuery({
        queryKey,
        queryFn: ({ pageParam }) => queryFn(pageParam),
        // SAFETY: widens null to the cursor type later pages use; useInfiniteQuery infers the page param from here.
        initialPageParam: null as string | null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
    });

    const items = query.data?.pages.flatMap((page) => page.items) ?? [];

    // onEndReached can fire several times while a page is loading; only ask for one page at a time.
    function loadMore() {
        const canLoadMore = query.hasNextPage && !query.isFetchingNextPage;
        if (canLoadMore) query.fetchNextPage();
    }

    const errorMessage = query.error ? t(getErrorMessageKey(query.error)) : null;

    return { ...query, items, loadMore, errorMessage };
}
