// REACT IMPORTS
import { useEffect, useEffectEvent, useRef, useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { LegendList } from "@legendapp/list/react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { Pagination } from "@/components/ui/custom-components/pagination/pagination";

// UTILS
import { getPaginationTotalPages } from "@/features/pagination/utils/getPaginationTotalPages";

// TYPES
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";
import type { UseQueryResult } from "@tanstack/react-query";
import type { LegendListProps, LegendListRef } from "@legendapp/list/react-native";

type LegendListOffsetProps<Item> = Omit<
    LegendListProps<Item>,
    | "data"
    | "children"
    | "ListEmptyComponent"
    | "ListFooterComponent"
    | "ListHeaderComponent"
    // Pull to refresh is built in (it refetches `query`), so callers don't pass their own.
    | "refreshing"
    | "onRefresh"
> & {
    // Above the summary row, e.g. the search field.
    ListHeaderComponent?: React.ReactElement;
    // What one item is called, for the total: { one: "user", other: "users" } → "96 users".
    itemLabel: { one: string; other: string };
    // Optional control on the right of the summary row, e.g. a SortSelect. With it, total and page sit together on the left.
    summaryAction?: React.ReactElement;
    // The useQuery result for one page. Use placeholderData: keepPreviousData so the old page stays while the next loads.
    // Pulling the list down calls its refetch.
    query: Pick<
        UseQueryResult<OffsetPaginatedResult<Item>>,
        "data" | "isError" | "isPending" | "isPlaceholderData" | "refetch"
    >;
    // The screen's page state (also in the queryKey). Highlighted right away, before its data arrives.
    page: number;
    onPageChange: (page: number) => void;
    // Shown while a page loads (first load, page change, new search), e.g. skeleton rows shaped like the items.
    LoadingComponent: React.ReactElement;
    // Shown when the page has no items.
    EmptyComponent: React.ReactElement;
};

// LegendList for offset-paginated data: a "96 users · Page 1 / 5" summary row, loading and empty states, page numbers under the items,
// a scroll back to the top on every page change, and pull to refresh. Use it for every offset-paginated list.
// The total shows only when there are items; the page label and page numbers only when there is more than one page.
// While a page loads, the items are replaced by LoadingComponent but the header and page numbers stay
// (keepPreviousData keeps the last result around, so they don't vanish and jump).
// When the last item on the last page goes away, it goes to the page before it by itself.
export function LegendListOffset<Item>({
    query,
    page,
    onPageChange,
    LoadingComponent,
    EmptyComponent,
    ListHeaderComponent,
    itemLabel,
    summaryAction,
    ...listProps
}: LegendListOffsetProps<Item>) {
    const { t } = useTranslation();

    const listRef = useRef<LegendListRef>(null);

    // Only a pull shows the refresh spinner, not background refetches (app focus, invalidation).
    const [isPullRefreshing, setIsPullRefreshing] = useState(false);

    const handleRefresh = async () => {
        setIsPullRefreshing(true);
        await query.refetch();
        setIsPullRefreshing(false);
    };

    const result = query.data;
    // First load, or keepPreviousData still showing the last page while this one loads.
    const isLoading = query.isPending || query.isPlaceholderData;
    const hasItems = result !== undefined && result.items.length > 0;

    const totalItems = result?.totalItems;
    const totalPages =
        result && totalItems !== undefined
            ? getPaginationTotalPages(totalItems, result.limit)
            : undefined;

    // Without a total, there's more than one page when this isn't the first or another page follows.
    const hasMultiplePages =
        totalPages === undefined
            ? page > 1 || (result !== undefined && result.nextPage !== null)
            : totalPages > 1;

    // An empty list says so through EmptyComponent: "0 users" next to it would only repeat it.
    const totalLabel =
        totalItems === undefined || !hasItems
            ? null
            : `${totalItems} ${totalItems === 1 ? itemLabel.one : itemLabel.other}`;

    // Only when there is somewhere to go: "Page 1 / 1" tells nothing.
    let pageLabel: string | null = null;

    if (hasMultiplePages && totalPages) {
        pageLabel = t("CustomComponents.LegendListOffset.pageOfTotal", { page, totalPages });
    } else if (hasMultiplePages) {
        pageLabel = t("CustomComponents.LegendListOffset.pageNumber", { page });
    }

    // The summary row shows when it has something in it: a label, or a control such as sort (kept even when a
    // filter leaves nothing, so it can be changed back).
    const hasSummaryRow =
        result !== undefined &&
        (totalLabel !== null || pageLabel !== null || Boolean(summaryAction));

    // Every item on this page is gone (removed, accepted, added elsewhere) while the list was open.
    const isPageEmpty = !isLoading && result !== undefined && !hasItems;
    // It was the last page, so it doesn't exist anymore: go to the one before it.
    const isPastLastPage = isPageEmpty && page > 1;
    // Other items are left to take their place: they come with the refetch. Not after an error: nothing is coming.
    const isRefilling = isPageEmpty && !query.isError && (totalItems ?? 0) > 0;

    const goToPreviousPage = useEffectEvent(() => onPageChange(page - 1));

    useEffect(() => {
        if (isPastLastPage) goToPreviousPage();
    }, [isPastLastPage, page]);

    const items = isLoading ? [] : (result?.items ?? []);
    const showLoading = isLoading || isPastLastPage || isRefilling;
    const emptyComponent = showLoading ? LoadingComponent : EmptyComponent;

    const handlePageChange = (page: number) => {
        onPageChange(page);
        listRef.current?.scrollToOffset({ offset: 0, animated: true });
    };

    // Page numbers only when there is more than one page.
    const footer =
        hasItems && hasMultiplePages ? (
            <View className="px-6 py-6">
                <Pagination
                    // The requested page, not the last loaded one, so the tap shows right away.
                    pagination={{ ...result, page }}
                    onPageChange={handlePageChange}
                    // Block further taps until this page has loaded.
                    disabled={isLoading}
                />
            </View>
        ) : null;

    return (
        <View className="flex-1 bg-background">
            <LegendList<Item>
                contentInsetAdjustmentBehavior="automatic"
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                {...(listProps as LegendListProps<Item>)}
                ref={listRef}
                refreshing={isPullRefreshing}
                onRefresh={handleRefresh}
                ListHeaderComponent={
                    <View>
                        {ListHeaderComponent}

                        {/* Total on the left (the result set). Page on the right (navigation), or next to the
						total when the right side holds a control such as sort. */}
                        {hasSummaryRow && (
                            <View className="flex-row items-center justify-between gap-3 px-6 pb-2 pt-3">
                                {summaryAction ? (
                                    <>
                                        <Text variant="muted" className="shrink text-xs uppercase">
                                            {[totalLabel, pageLabel].filter(Boolean).join(" · ")}
                                        </Text>
                                        {summaryAction}
                                    </>
                                ) : (
                                    <>
                                        <Text variant="muted" className="text-xs uppercase">
                                            {totalLabel}
                                        </Text>
                                        <Text variant="muted" className="text-xs uppercase">
                                            {pageLabel}
                                        </Text>
                                    </>
                                )}
                            </View>
                        )}
                    </View>
                }
                data={items}
                ListEmptyComponent={emptyComponent}
                ListFooterComponent={footer}
            />
        </View>
    );
}
