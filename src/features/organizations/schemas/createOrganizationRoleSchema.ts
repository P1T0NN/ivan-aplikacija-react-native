// LIBRARIES
import { z } from "zod";

// TYPES
import type { OrganizationPermission } from "@/features/organizations/types/organizationsTypes";

// The same rules as Rust's CreateOrganizationRoleRequest: a name of 1 to 50 characters, trimmed first so "  " fails.
// Permissions come from the checklist, never typed, so they can't be wrong: no checks, only their type. An empty list
// is allowed (a role that can't do anything yet).
// The whole request, so the organization goes along too (from the route, never typed: it can't fail).
export const createOrganizationRoleSchema = z.object({
    organizationId: z.string(),
    name: z.string().trim().min(1).max(50),
    permissions: z.array(z.custom<OrganizationPermission>()),
});

export type CreateOrganizationRoleInputSchema = z.input<typeof createOrganizationRoleSchema>;
export type CreateOrganizationRoleOutputSchema = z.output<typeof createOrganizationRoleSchema>;
