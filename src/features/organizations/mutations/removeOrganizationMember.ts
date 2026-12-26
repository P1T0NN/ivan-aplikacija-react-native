// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type RemoveOrganizationMemberInput = {
    organizationId: string;
    userId: string;
};

/**
 * Removes a member from the organization. Needs remove_members.
 * Rust answers 404 if they're already gone, 403 without the permission, 409 if they lead a team (it needs a new lead
 * first) or are the owner. The message is about team leads: the button never shows for the owner.
 */
export const removeOrganizationMember = appMutationOptions({
    mutationFn: ({ organizationId, userId }: RemoveOrganizationMemberInput) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.removeOrganizationMember(organizationId, userId),
            { method: "DELETE" },
        ).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.MEMBER_NOT_FOUND",
                409: "ErrorMessages.Organizations.TEAM_LEAD_CANNOT_BE_REMOVED",
            }),
        ),
    // The organizations list too (member counts).
    invalidates: () => organizationsQueryKeys.organizations(),
});
