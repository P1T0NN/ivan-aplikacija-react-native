// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { queryClient } from "@/lib/tanstackQuery/queryClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// SCHEMAS
import { deleteUserAccountSchema } from "@/features/profile/schemas/deleteUserAccountSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { DeleteUserAccountOutputSchema } from "@/features/profile/schemas/deleteUserAccountSchema";

/**
 * Step 2 of deleting the account: Rust checks the emailed code and deletes the user and everything that belongs to
 * them (sessions, memberships, requests). Then the app signs out like signOut does: Better Auth clears the stored
 * session (its row is already gone, which sign-out accepts), the cache is emptied, and the root layout shows login.
 * Rust answers 204; 422 if the code is wrong, expired or was tried too often, 409 if the user became an owner
 * meanwhile, 429 when tried too often. Not optimistic: Rust checks the code.
 */
export const deleteUserAccount = appMutationOptions({
    mutationFn: async ({ code }: DeleteUserAccountOutputSchema) => {
        await rustApiFetch<null>(RUST_API_ROUTE_PATHS.user.deleteUserAccount, {
            method: "DELETE",
            body: { code },
        }).match(
            () => undefined,
            throwAppError({
                409: "ErrorMessages.Profile.OWNS_ORGANIZATIONS",
                422: "ErrorMessages.Profile.DELETION_CODE_INVALID",
            }),
        );

        await authClient.signOut({ fetchOptions: { throw: true } });

        // Nothing cached belongs to anyone anymore; the next account on this phone must not see it.
        queryClient.clear();
    },
    schema: deleteUserAccountSchema,
});
