// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// SCHEMAS
import { updateProfileNameSchema } from "@/features/profile/schemas/updateProfileNameSchema";

// TYPES
import type { UpdateProfileNameOutputSchema } from "@/features/profile/schemas/updateProfileNameSchema";

/**
 * Renames the signed-in user. Better Auth saves it in the `user` table and refreshes the session by itself, so the
 * Profile header shows the new name. `mutate({ name })` with the raw name: the schema trims and checks it.
 * Not optimistic: a form.
 */
export const updateProfileName = appMutationOptions({
    mutationFn: async ({ name }: UpdateProfileNameOutputSchema) => {
        await authClient.updateUser({ name, fetchOptions: { throw: true } });
    },
    schema: updateProfileNameSchema,
    // Rust reads names from the same `user` table, so member lists and pages show the new one after a refetch.
    invalidates: () => organizationsQueryKeys.organizations(),
});
