// REACT IMPORTS
import { useState } from "react";

// LIBRARIES
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";
import { getFieldErrors } from "@/lib/zod/getFieldErrors";

// UTILS
import { getErrorMessageKey } from "@/features/errors/utils/getErrorMessageKey";

// TYPES
import type { MutateOptions, UseMutationOptions } from "@tanstack/react-query";
import type { AppMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";
import type { FieldErrors } from "@/lib/zod/getFieldErrors";

// What the screen adds to a mutation's options: its success message, and its own steps (navigation, resetting a
// form). The request and the refetch come from the mutation's options.
type AppMutationScreenOptions<TData, TVariables> = Omit<
    UseMutationOptions<TData, Error, TVariables>,
    "mutationFn" | "onMutate" | "meta"
> & {
    // Toast shown once the mutation and its refetch are done, so it appears when the screen already shows the
    // change. Required, so no action finishes silently: the toast is the only feedback left when the user closed the
    // sheet mid-request. null only when the screen itself is the feedback (e.g. the app reloads) or onSuccess shows
    // its own.
    successMessage: string | null;
};

/**
 * Every mutation in the app. Nothing on screen changes, closes or navigates until the server answered: the button
 * shows a spinner (`isPending`), then the screen's `onSuccess` runs, then the refetch (`invalidates`), then the
 * success toast. If the server refuses, the screen stays as it was, with an error toast and `errorMessage`.
 *
 *   const archiveOrganizationMutation = useAppMutation(archiveOrganization, {
 *       successMessage: t("…organizationDeleted"),
 *       onSuccess: () => router.dismissTo("/my-organizations"),
 *   });
 *
 * Forms: `mutate` takes the raw values; failing fields go to `fieldErrors`, for each FormInput.
 */
export function useAppMutation<TData, TVariables, TInput>(
    {
        mutationFn,
        schema,
        invalidates,
        staysOnOrganizationLocked = false,
    }: AppMutationOptions<TData, TVariables, TInput>,
    { successMessage, ...screenOptions }: AppMutationScreenOptions<TData, TVariables>,
) {
    const { t } = useTranslation();

    const queryClient = useQueryClient();

    // Set on each press: empty until the first one, refreshed (or cleared) every time the user tries again.
    const [fieldErrors, setFieldErrors] = useState<FieldErrors<TInput>>({});

    const mutation = useMutation({
        ...screenOptions,
        mutationFn,
        // Read by queryClient, when the organization turns out to be locked.
        meta: { staysOnOrganizationLocked },
        onSuccess: async (data, variables, onMutateResult, context) => {
            // Before the refetch, so the screen can navigate away first.
            await screenOptions.onSuccess?.(data, variables, onMutateResult, context);

            // Awaited, so the mutation stays pending until the fresh data is on screen.
            if (invalidates) await queryClient.invalidateQueries({ queryKey: invalidates(variables) });

            if (successMessage) toast.success(successMessage);
        },
        onError: (error, variables, onMutateResult, context) => {
            // Shown even when the error is also inline, because the sheet or screen showing it may already be closed.
            toast.error(t(getErrorMessageKey(error)));

            return screenOptions.onError?.(error, variables, onMutateResult, context);
        },
    });

    function mutate(input: TInput, callbacks?: MutateOptions<TData, Error, TVariables>) {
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
