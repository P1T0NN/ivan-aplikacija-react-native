// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { optimisticMutationOptions } from "@/lib/tanstackQuery/optimisticMutationOptions";
import { updateInCachedPages } from "@/lib/tanstackQuery/optimisticCache";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type {
    OrganizationMember,
    OrganizationRole,
} from "@/features/organizations/types/organizationsTypes";

type UpdateOrganizationMemberRoleInput = {
    organizationId: string;
    userId: string;
    roleId: string;
};

/**
 * Moves a member to another role of the same organization. Needs change_member_roles.
 * Rust answers 404 if the member or role is gone, 403 without the permission, 409 if it involves the owner role
 * (only an ownership transfer changes the owner).
 * Optimistic: the new role shows at once in every members list and on the member's own page.
 */
export const updateOrganizationMemberRole = optimisticMutationOptions({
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
    // Not just updateInPages: the member's own page (organizationMember) changes too. It sits under the members key,
    // so saving that key saves both.
    optimisticUpdate: {
        queryKey: ({ organizationId }) => organizationsQueryKeys.organizationMembers(organizationId),
        apply: (queryClient, { organizationId, userId, roleId }) => {
            // The picker just showed the roles, so they're cached: the new role's name comes from there.
            const newRole = queryClient
                .getQueryData<OrganizationRole[]>(organizationsQueryKeys.allOrganizationRoles(organizationId))
                ?.find((role) => role.id === roleId);
            if (!newRole) return;

            const withNewRole = (member: OrganizationMember): OrganizationMember => ({
                ...member,
                roleId: newRole.id,
                roleName: newRole.name,
            });

            updateInCachedPages<OrganizationMember>(
                queryClient,
                organizationsQueryKeys.organizationMembers(organizationId),
                (member) => member.userId === userId,
                withNewRole,
            );
            queryClient.setQueryData<OrganizationMember>(
                organizationsQueryKeys.organizationMember(organizationId, userId),
                (cachedMember) => cachedMember && withNewRole(cachedMember),
            );
        },
    },
    // Roles show in the organizations list, this organization's permissions, its members and the member's page.
    invalidates: () => organizationsQueryKeys.organizations(),
});
