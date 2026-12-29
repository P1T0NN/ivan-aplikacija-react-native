// TYPES
import type { QueryKey } from "@tanstack/react-query";
import type { z } from "zod";

// A mutation, as useAppMutation takes it.
export type AppMutationOptions<TData, TVariables, TInput> = {
    mutationFn: (variables: TVariables) => Promise<TData>;
    // For forms: `mutate` takes the raw values, validates them with this schema, and only sends when they pass,
    // with the schema's output (trimmed, lowercased, …). Failing fields go to `fieldErrors`.
    schema?: z.ZodType<TVariables, TInput>;
    // Refetched once it succeeded; the mutation stays pending until the fresh data is on screen.
    invalidates?: (variables: TVariables) => QueryKey;
    // For a mutation from outside the organization (joining it): if it's locked, only the message shows. Otherwise the user
    // also goes back to their organizations (queryClient).
    staysOnOrganizationLocked?: boolean;
};

/**
 * Describes one mutation once, in its feature's `mutations/` file: the request (with its error messages), the form
 * schema if it has one, and what to refetch. Components pass it to `useAppMutation` with only what belongs to the
 * screen (the success message, navigation). Every function gets the variables passed to `mutate`.
 *
 *   export const archiveOrganization = appMutationOptions({
 *       mutationFn: (organizationId: string) => rustApiFetch(...).match(() => undefined, throwAppError({ ... })),
 *       invalidates: () => organizationsQueryKeys.organizations(),
 *   });
 */
export function appMutationOptions<TData, TVariables = void, TInput = TVariables>(
    options: AppMutationOptions<TData, TVariables, TInput>,
) {
    return options;
}
