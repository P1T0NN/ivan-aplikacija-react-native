// LIBRARIES
import { z } from "zod";

// SCHEMAS
import { createOrganizationRoleSchema } from "@/features/organizations/schemas/createOrganizationRoleSchema";

// Editing follows the same rules as creating (Rust's UpdateOrganizationRoleRequest), so it reuses
// createOrganizationRoleSchema. Partial because the edit form sends only what changed: `name` when it was renamed,
// `permissions` (the whole new list, which Rust puts in place of the old one) when any box changed.
// The whole request, so the organization and role go along too (from the route, never typed: they can't fail).
export const updateOrganizationRoleSchema = createOrganizationRoleSchema
    .omit({ organizationId: true })
    .partial()
    .extend({ organizationId: z.string(), roleId: z.string() });

export type UpdateOrganizationRoleInputSchema = z.input<typeof updateOrganizationRoleSchema>;
export type UpdateOrganizationRoleOutputSchema = z.output<typeof updateOrganizationRoleSchema>;
