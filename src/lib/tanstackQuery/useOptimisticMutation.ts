// LIBRARIES
import { useAppMutationCore } from "@/lib/tanstackQuery/useAppMutationCore";

// TYPES
import type { OptimisticMutationOptions } from "@/lib/tanstackQuery/optimisticMutationOptions";
import type { AppMutationScreenOptions } from "@/lib/tanstackQuery/useAppMutationCore";

/**
 * An optimistic mutation: the cache changes and the success toast shows at once, before the server answers. If the
 * server refuses, the cache goes back and an error toast says why. Either way, `invalidates` is refetched.
 * Takes only `optimisticMutationOptions`; a normal mutation's options fail `tsc` here (use useAppMutation).
 *
 *   const declineJoinRequestMutation = useOptimisticMutation(declineOrganizationJoinRequest, {
 *       successMessage: t("…declined"),
 *   });
 *   declineJoinRequestMutation.mutate({ organizationId, joinRequestId });
 *   close(); // Right away: the change already shows, there's nothing to wait for.
 */
export function useOptimisticMutation<TData, TVariables>(
    options: OptimisticMutationOptions<TData, TVariables>,
    screenOptions: AppMutationScreenOptions<TData, TVariables>,
) {
    return useAppMutationCore<TData, TVariables, TVariables>(options, screenOptions);
}
