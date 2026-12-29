// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

/**
 * The signed-in user leaves the organization. Anyone may, except the owner, who must transfer ownership first, and
 * someone who leads a team in it, who must make someone else its lead first. `mutate(organizationId)`.
 * Works on a locked organization too, also for a team lead: their teams go to the owner.
 * Rust answers 204; 404 if they're not a member anymore, 409 for a team lead or the owner. The message is about team
 * leads: the owner never gets the button.
 */
export const leaveOrganization = appMutationOptions({
    mutationFn: (organizationId: string) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.organizations.leaveOrganization(organizationId), {
            method: "POST",
        }).match(
            () => undefined,
            throwAppError({
                404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
                409: "ErrorMessages.Organizations.TEAM_LEAD_CANNOT_LEAVE",
            }),
        ),
    invalidates: () => organizationsQueryKeys.organizations(),
});
