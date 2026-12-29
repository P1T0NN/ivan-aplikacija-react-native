// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// SCHEMAS
import { joinOrganizationSchema } from "@/features/organizations/schemas/joinOrganizationSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { JoinOrganizationOutputSchema } from "@/features/organizations/schemas/joinOrganizationSchema";

/**
 * Asks to join the organization with this join code. Nothing joins yet: the organization's owner accepts or
 * declines the request, so the organization only shows in the list after that. Rust answers 201 with an empty body;
 * 404 if no organization has the code, 409 if the user is already a member or already asked, 423 if it's locked.
 * `mutate({ joinCode })` with the raw code: the schema trims and uppercases it.
 */
export const joinOrganization = appMutationOptions({
    mutationFn: ({ joinCode }: JoinOrganizationOutputSchema) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.organizations.joinOrganization, {
            method: "POST",
            body: { joinCode },
        }).match(
            () => undefined,
            throwAppError({
                404: "ErrorMessages.Organizations.JOIN_CODE_NOT_FOUND",
                409: "ErrorMessages.Organizations.ALREADY_MEMBER_OR_REQUESTED",
            }),
        ),
    schema: joinOrganizationSchema,
    staysOnOrganizationLocked: true,
    // The list's response carries hasPendingJoinRequest, which is now true: the pending card shows on the way back.
    invalidates: () => organizationsQueryKeys.myOrganizations(),
});
