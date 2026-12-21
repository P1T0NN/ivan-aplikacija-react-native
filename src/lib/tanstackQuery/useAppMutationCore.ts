// REACT IMPORTS
import { useState } from "react";

// LIBRARIES
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";
import { restoreSavedQueries, saveQueriesForRollback } from "@/lib/tanstackQuery/optimisticCache";
import { getFieldErrors } from "@/lib/zod/getFieldErrors";

// UTILS
import { getErrorMessageKey } from "@/features/errors/utils/getErrorMessageKey";

// TYPES
import type { MutateOptions, UseMutationOptions } from "@tanstack/react-query";
import type { AppMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";
import type { OptimisticMutationOptions } from "@/lib/tanstackQuery/optimisticMutationOptions";
import type { SavedQueries } from "@/lib/tanstackQuery/optimisticCache";
import type { FieldErrors } from "@/lib/zod/getFieldErrors";

// What the screen adds to a mutation's options: its success message, and its own steps (navigation, resetting a
// form). The request, the cache changes and the refetch come from the mutation's options.
export type AppMutationScreenOptions<TData, TVariables> = Omit<
    UseMutationOptions<TData, Error, TVariables, SavedQueries | undefined>,
    "mutationFn" | "onMutate"
> & {
    // Toast shown once the mutation and its refetch are done, so it appears when the screen already shows the
    // change; for an optimistic mutation, right after the cache changed. Required, so no action finishes silently:
    // the toast is the only feedback left when the user closed the sheet mid-request. null only when the screen
    // itself is the feedback (e.g. the app reloads) or onSuccess shows its own.
    successMessage: string | null;
};

/**
 * The engine behind useAppMutation and useOptimisticMutation; components use those two, never this. Everything every
 * mutation needs: a double-submit guard, a user-facing error message, a toast for every success and failure, form
 * validation (`schema`), the refetch (`invalidates`), and for optimistic mutations the cache change with rollback.
 * The screen's own onSuccess runs before the refetch, so it can navigate away first.
 */
export function useAppMutationCore<TData, TVariables, TInput>(
    options: AppMutationOptions<TData, TVariables, TInput> | OptimisticMutationOptions<TData, TVariables>,
    { successMessage, ...screenOptions }: AppMutationScreenOptions<TData, TVariables>,
) {
    const { t } = useTranslation();

    const queryClient = useQueryClient();

    // Set on each press: empty until the first one, refreshed (or cleared) every time the user tries again.
    const [fieldErrors, setFieldErrors] = useState<FieldErrors<TInput>>({});

    const { mutationFn, invalidates } = options;
    const schema = options.kind === "standard" ? options.schema : undefined;
    const optimisticUpdate = options.kind === "optimistic" ? options.optimisticUpdate : undefined;
    const isOptimistic = optimisticUpdate !== undefined;

    // Returned and awaited, so the mutation stays pending until the fresh data is on screen.
    const refetchInvalidated = (variables: TVariables) =>
        invalidates && queryClient.invalidateQueries({ queryKey: invalidates(variables) });

    const mutation = useMutation({
        ...screenOptions,
        mutationFn,
        // Optimistic: save what's cached, change it, and say it worked, all before the server answers.
        onMutate: async (variables) => {
            if (!optimisticUpdate) return undefined;

            const savedQueries = await saveQueriesForRollback(
                queryClient,
                optimisticUpdate.queryKey(variables),
            );
            optimisticUpdate.apply(queryClient, variables);

            if (successMessage) toast.success(successMessage);

            return savedQueries;
        },
        onSuccess: async (data, variables, savedQueries, context) => {
            await screenOptions.onSuccess?.(data, variables, savedQueries, context);

            if (isOptimistic) return;

            await refetchInvalidated(variables);
            if (successMessage) toast.success(successMessage);
        },
        onError: (error, variables, savedQueries, context) => {
            // Optimistic: the cache goes back to how it was before onMutate.
            restoreSavedQueries(queryClient, savedQueries);

            // Shown even when the error is also inline, because the sheet or screen showing it may already be closed.
            toast.error(t(getErrorMessageKey(error)));

            return screenOptions.onError?.(error, variables, savedQueries, context);
        },
        // Optimistic: refetch either way, so the cache matches the server after a success or a rollback.
        onSettled: async (data, error, variables, savedQueries, context) => {
            await screenOptions.onSettled?.(data, error, variables, savedQueries, context);

            if (isOptimistic) await refetchInvalidated(variables);
        },
    });

    function mutate(
        input: TInput,
        callbacks?: MutateOptions<TData, Error, TVariables, SavedQueries | undefined>,
    ) {
        // Disabled buttons don't block keyboard "Go", so guard here too.
        if (mutation.isPending) return;

        if (!schema) {
            // SAFETY: without a schema, TInput defaults to TVariables: the input is sent as is.
            mutation.mutate(input as unknown as TVariables, callbacks);
            return;
        }

        const result = schema.safeParse(input);

        if (!result.success) {
            setFieldErrors(getFieldErrors<TInput>(result.error));
            return;
        }

        setFieldErrors({});
        mutation.mutate(result.data, callbacks);
    }

    // For inline display: <ErrorMessage message={mutation.errorMessage} />.
    const errorMessage = mutation.error ? t(getErrorMessageKey(mutation.error)) : null;

    return { ...mutation, mutate, errorMessage, fieldErrors };
}
