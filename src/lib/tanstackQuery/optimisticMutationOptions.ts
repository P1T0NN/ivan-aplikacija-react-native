// LIBRARIES
import { removeFromCachedPages, updateInCachedPages } from "@/lib/tanstackQuery/optimisticCache";

// TYPES
import type { QueryClient, QueryKey } from "@tanstack/react-query";

// The cache change made before the server answers. Everything under `queryKey` is saved first and put back if the
// server refuses.
type OptimisticUpdate<TVariables> = {
    queryKey: (variables: TVariables) => QueryKey;
    apply: (queryClient: QueryClient, variables: TVariables) => void;
};

// An optimistic mutation, as useOptimisticMutation takes it: the screen changes at once, and goes back if the server
// refuses. No `schema`: forms are never optimistic, the server refuses them too often.
// `kind` keeps it apart from AppMutationOptions, so each hook only accepts its own kind.
export type OptimisticMutationOptions<TData, TVariables> = {
    kind: "optimistic";
    mutationFn: (variables: TVariables) => Promise<TData>;
    optimisticUpdate: OptimisticUpdate<TVariables>;
    // Refetched once the server answered, either way, so the cache matches it after a success or a rollback.
    invalidates?: (variables: TVariables) => QueryKey;
};

// Exactly one of these says what changes; the first two cover lists, optimisticUpdate anything else.
type OptimisticMutationOptionsInput<TData, TVariables, TItem> = {
    mutationFn: (variables: TVariables) => Promise<TData>;
    invalidates?: (variables: TVariables) => QueryKey;
    // Takes the matching item out of every cached page of a list (and lowers its total).
    removeFromPages?: {
        queryKey: (variables: TVariables) => QueryKey;
        isItemToRemove: (item: TItem, variables: TVariables) => boolean;
    };
    // Changes the matching item wherever it shows in a cached list.
    updateInPages?: {
        queryKey: (variables: TVariables) => QueryKey;
        isItemToUpdate: (item: TItem, variables: TVariables) => boolean;
        updateItem: (item: TItem, variables: TVariables) => TItem;
    };
    optimisticUpdate?: OptimisticUpdate<TVariables>;
};

/**
 * Describes one optimistic mutation once, in its feature's `mutations/` file: the request (with its error messages),
 * the cache change made before the server answers, and what to refetch. Components pass it to
 * `useOptimisticMutation`. Every function gets the variables passed to `mutate`.
 *
 *   export const declineOrganizationJoinRequest = optimisticMutationOptions({
 *       mutationFn: ({ organizationId, joinRequestId }: DeclineInput) => rustApiFetch(...).match(...),
 *       removeFromPages: {
 *           queryKey: ({ organizationId }) => organizationsQueryKeys.organizationJoinRequests(organizationId),
 *           isItemToRemove: (joinRequest: OrganizationJoinRequest, { joinRequestId }) => joinRequest.id === joinRequestId,
 *       },
 *       invalidates: () => organizationsQueryKeys.organizations(),
 *   });
 *
 * Only where the server almost never refuses: see CodingRules.
 */
export function optimisticMutationOptions<TData, TVariables = void, TItem = never>({
    mutationFn,
    invalidates,
    removeFromPages,
    updateInPages,
    optimisticUpdate,
}: OptimisticMutationOptionsInput<TData, TVariables, TItem>): OptimisticMutationOptions<TData, TVariables> {
    if (removeFromPages) {
        return {
            kind: "optimistic",
            mutationFn,
            invalidates,
            optimisticUpdate: {
                queryKey: removeFromPages.queryKey,
                apply: (queryClient, variables) =>
                    removeFromCachedPages<TItem>(
                        queryClient,
                        removeFromPages.queryKey(variables),
                        (item) => removeFromPages.isItemToRemove(item, variables),
                    ),
            },
        };
    }

    if (updateInPages) {
        return {
            kind: "optimistic",
            mutationFn,
            invalidates,
            optimisticUpdate: {
                queryKey: updateInPages.queryKey,
                apply: (queryClient, variables) =>
                    updateInCachedPages<TItem>(
                        queryClient,
                        updateInPages.queryKey(variables),
                        (item) => updateInPages.isItemToUpdate(item, variables),
                        (item) => updateInPages.updateItem(item, variables),
                    ),
            },
        };
    }

    // A setup bug, not an expected failure: an optimistic mutation that changes nothing.
    if (!optimisticUpdate) {
        throw new Error("optimisticMutationOptions needs removeFromPages, updateInPages or optimisticUpdate.");
    }

    return { kind: "optimistic", mutationFn, invalidates, optimisticUpdate };
}
