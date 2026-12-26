// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type TransferTeamLeadInput = {
    organizationId: string;
    teamId: string;
    // The member of the team who becomes its lead.
    userId: string;
};

/**
 * Makes another member of the team its lead; the old lead stays in it as a normal member (204). Only for the team's
 * lead and the owner. Rust answers 403 to anyone else, 404 if the team is gone or the person isn't in it anymore, 409
 * if they already lead it or the team changed meanwhile.
 */
export const transferTeamLead = appMutationOptions({
    mutationFn: ({ organizationId, teamId, userId }: TransferTeamLeadInput) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.teams.transferTeamLead(organizationId, teamId), {
            method: "POST",
            body: { userId },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Teams.LEAD_OR_OWNER_ONLY",
                404: "ErrorMessages.Teams.TEAM_MEMBER_NOT_FOUND",
                409: "ErrorMessages.Teams.TEAM_CHANGED",
            }),
        ),
    // The lead shows in the teams list and decides who may manage the team. Also the teams the user leads (Delete
    // account).
    invalidates: () => organizationsQueryKeys.organizations(),
});
