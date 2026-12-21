// TYPES
import type { QueryClient, QueryKey } from "@tanstack/react-query";

// What useAppMutation saved before an optimistic change, to put back if the server refuses: every cached query under
// a key, as it was.
export type SavedQueries = [QueryKey, unknown][];

// Any paginated list in the cache (OffsetPaginatedResult and the feature results built on it).
type CachedPage<Item> = { items: Item[]; totalItems?: number };

function isCachedPage<Item>(data: unknown): data is CachedPage<Item> {
    return typeof data === "object" && data !== null && "items" in data && Array.isArray(data.items);
}

/**
 * The first step of every optimistic change (useAppMutation calls it): stops what is still loading under `queryKey`
 * (a late answer would undo the change) and saves every cached query under it, for `restoreSavedQueries`.
 */
export async function saveQueriesForRollback(
    queryClient: QueryClient,
    queryKey: QueryKey,
): Promise<SavedQueries> {
    await queryClient.cancelQueries({ queryKey });

    return queryClient.getQueriesData({ queryKey });
}

/**
 * Takes the matching items out of every cached list page under `queryKey` (each page, search and order), and lowers
 * its total by as many. Other queries under the same key (one item's page, a count) are left alone.
 *
 *   removeFromCachedPages<OrganizationInvitation>(queryClient, invitationsKey, (item) => item.id === invitationId);
 */
export function removeFromCachedPages<Item>(
    queryClient: QueryClient,
    queryKey: QueryKey,
    isItemToRemove: (item: Item) => boolean,
) {
    for (const [cachedQueryKey, cachedData] of queryClient.getQueriesData({ queryKey })) {
        if (!isCachedPage<Item>(cachedData)) continue;

        const keptItems = cachedData.items.filter((item) => !isItemToRemove(item));
        const removedCount = cachedData.items.length - keptItems.length;
        if (removedCount === 0) continue;

        queryClient.setQueryData<CachedPage<Item>>(cachedQueryKey, {
            ...cachedData,
            items: keptItems,
            totalItems:
                cachedData.totalItems === undefined ? undefined : cachedData.totalItems - removedCount,
        });
    }
}

/**
 * Changes the matching items in every cached list page under `queryKey`, the rest stays as it is.
 *
 *   updateInCachedPages<OrganizationMember>(queryClient, membersKey, isThisMember, (member) => ({ ...member, roleName }));
 */
export function updateInCachedPages<Item>(
    queryClient: QueryClient,
    queryKey: QueryKey,
    isItemToUpdate: (item: Item) => boolean,
    updateItem: (item: Item) => Item,
) {
    for (const [cachedQueryKey, cachedData] of queryClient.getQueriesData({ queryKey })) {
        if (!isCachedPage<Item>(cachedData)) continue;
        if (!cachedData.items.some(isItemToUpdate)) continue;

        queryClient.setQueryData<CachedPage<Item>>(cachedQueryKey, {
            ...cachedData,
            items: cachedData.items.map((item) => (isItemToUpdate(item) ? updateItem(item) : item)),
        });
    }
}

// After a refused optimistic mutation (useAppMutation calls it): every query saved by saveQueriesForRollback goes
// back to how it was.
export function restoreSavedQueries(queryClient: QueryClient, savedQueries: SavedQueries | undefined) {
    for (const [queryKey, data] of savedQueries ?? []) {
        queryClient.setQueryData(queryKey, data);
    }
}
