// TYPES
import type { QueryKey } from "@tanstack/react-query";
import type { z } from "zod";

// A normal mutation, as useAppMutation takes it: the screen waits for the server, then shows the result.
// `kind` keeps it apart from OptimisticMutationOptions, so each hook only accepts its own kind.
export type AppMutationOptions<TData, TVariables, TInput> = {
    kind: "standard";
    mutationFn: (variables: TVariables) => Promise<TData>;
    // For forms: `mutate` takes the raw values, validates them with this schema, and only sends when they pass,
    // with the schema's output (trimmed, lowercased, …). Failing fields go to `fieldErrors`.
    schema?: z.ZodType<TVariables, TInput>;
    // Refetched once it succeeded; the mutation stays pending until the fresh data is on screen.
    invalidates?: (variables: TVariables) => QueryKey;
};

/**
 * Describes one normal mutation once, in its feature's `mutations/` file: the request (with its error messages), the
 * form schema if it has one, and what to refetch. Components pass it to `useAppMutation` with only what belongs to
 * the screen (the success message, navigation). Every function gets the variables passed to `mutate`.
 *
 *   export const archiveOrganization = appMutationOptions({
 *       mutationFn: (organizationId: string) => rustApiFetch(...).match(() => undefined, throwAppError({ ... })),
 *       invalidates: () => organizationsQueryKeys.organizations(),
 *   });
 *
 * When the screen should change before the server answers, use optimisticMutationOptions instead.
 */
export function appMutationOptions<TData, TVariables = void, TInput = TVariables>(
    options: Omit<AppMutationOptions<TData, TVariables, TInput>, "kind">,
): AppMutationOptions<TData, TVariables, TInput> {
    return { kind: "standard", ...options };
}
