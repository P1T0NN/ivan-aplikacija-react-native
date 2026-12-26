// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type UpdateOrganizationMemberRoleInput = {
    organizationId: string;
    userId: string;
    roleId: string;
};

/**
 * Moves a member to another role of the same organization. Needs change_member_roles.
 * Rust answers 404 if the member or role is gone, 403 without the permission, 409 if it involves the owner role
 * (only an ownership transfer changes the owner).
 */
export const updateOrganizationMemberRole = appMutationOptions({
    mutationFn: ({ organizationId, userId, roleId }: UpdateOrganizationMemberRoleInput) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.updateOrganizationMemberRole(organizationId, userId),
            { method: "PATCH", body: { roleId } },
        ).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.MEMBER_OR_ROLE_NOT_FOUND",
                409: "ErrorMessages.Organizations.OWNER_CHANGE_NEEDS_TRANSFER",
            }),
        ),
    // Roles show in the organizations list, this organization's permissions, its members and the member's page.
    invalidates: () => organizationsQueryKeys.organizations(),
});
