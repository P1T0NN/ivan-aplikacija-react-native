// LIBRARIES
import { useAppMutationCore } from "@/lib/tanstackQuery/useAppMutationCore";

// TYPES
import type { AppMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";
import type { AppMutationScreenOptions } from "@/lib/tanstackQuery/useAppMutationCore";

/**
 * A normal mutation: the screen waits for the server (spinner on), then the refetch, then the success toast.
 * Takes only `appMutationOptions`; an optimistic mutation's options fail `tsc` here (use useOptimisticMutation).
 *
 *   const archiveOrganizationMutation = useAppMutation(archiveOrganization, {
 *       successMessage: t("…organizationDeleted"),
 *       onSuccess: () => router.dismissTo("/my-organizations"),
 *   });
 *
 * Forms: `mutate` takes the raw values; failing fields go to `fieldErrors`, for each FormInput.
 */
export function useAppMutation<TData, TVariables, TInput>(
    options: AppMutationOptions<TData, TVariables, TInput>,
    screenOptions: AppMutationScreenOptions<TData, TVariables>,
) {
    return useAppMutationCore(options, screenOptions);
}
