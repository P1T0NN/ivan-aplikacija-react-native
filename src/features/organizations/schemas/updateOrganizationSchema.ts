// LIBRARIES
import { z } from "zod";

// SCHEMAS
import { createOrganizationSchema } from "@/features/organizations/schemas/createOrganizationSchema";

// Renaming follows the same naming rules as creating (Rust's UpdateOrganizationRequest reuses them), so it reuses
// createOrganizationSchema. Partial because an edit form sends only what changed (useFormChanges' `changes`).
// Today the name is the only field, and Save stays disabled until it changes, so `name` is always there when sent.
// The whole request, so the organization goes along too (from the screen, never typed: it can't fail).
export const updateOrganizationSchema = createOrganizationSchema
    .partial()
    .extend({ organizationId: z.string() });

export type UpdateOrganizationInputSchema = z.input<typeof updateOrganizationSchema>;
export type UpdateOrganizationOutputSchema = z.output<typeof updateOrganizationSchema>;
