// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import i18n from "@/lib/i18n";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// SCHEMAS
import { createOrganizationInvitationSchema } from "@/features/organizations/schemas/createOrganizationInvitationSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { CreateOrganizationInvitationOutputSchema } from "@/features/organizations/schemas/createOrganizationInvitationSchema";

/**
 * Invites someone to the organization by email. Needs invite_members. Rust emails them the invitation, in the app's
 * language (`locale`). `mutate({ organizationId, email })` with the raw email: the schema trims and checks it.
 * Rust answers 202 whether or not the email has an account, so nobody can find out which emails are registered:
 * only people who already have an account get the invitation, and it's saved and sent after the answer.
 * 404 if the user isn't a member anymore, 403 without the permission, 409 if a member already uses that email.
 * Not optimistic: a form, and Rust may refuse it.
 */
export const createOrganizationInvitation = appMutationOptions({
    mutationFn: ({ organizationId, email }: CreateOrganizationInvitationOutputSchema) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.createOrganizationInvitation(organizationId),
            { method: "POST", body: { email, locale: i18n.language } },
        ).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
                409: "ErrorMessages.Organizations.EMAIL_ALREADY_MEMBER",
            }),
        ),
    schema: createOrganizationInvitationSchema,
    // The organization, its Invitations list and the Members tab card.
    // SYSTEM DESIGN: Rust saves the invitation after answering (so the answer takes the same time whether or not the
    // email has an account), so this refetch can come back before the new invitation exists. The cost: it may show up
    // only on the next refresh. Accepted, because Rust must not say whether the email has an account. To change it,
    // Rust would have to save before answering.
    invalidates: ({ organizationId }) => organizationsQueryKeys.organization(organizationId),
});
