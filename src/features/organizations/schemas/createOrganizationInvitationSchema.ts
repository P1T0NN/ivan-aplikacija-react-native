// LIBRARIES
import { z } from "zod";

// The same rules as Rust's CreateOrganizationInvitationRequest: a valid email, at most 254 characters.
// Trimmed and lowercased first, so " Ana@Mail.com " validates (Rust compares emails ignoring case anyway).
// The whole request, so the organization goes along too (from the route, never typed: it can't fail).
export const createOrganizationInvitationSchema = z.object({
    organizationId: z.string(),
    email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
});

export type CreateOrganizationInvitationInputSchema = z.input<typeof createOrganizationInvitationSchema>;
export type CreateOrganizationInvitationOutputSchema = z.output<typeof createOrganizationInvitationSchema>;
