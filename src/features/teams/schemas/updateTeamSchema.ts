// LIBRARIES
import { z } from "zod";

// SCHEMAS
import { createTeamSchema } from "@/features/teams/schemas/createTeamSchema";

// Editing follows the same rules as creating (Rust's UpdateTeamRequest), so it reuses createTeamSchema. Partial because
// the edit form sends only what changed. A blank description is sent as "", which removes it.
// The whole request, so the organization and team go along too (from the team's page, never typed: they can't fail).
export const updateTeamSchema = createTeamSchema
    .omit({ organizationId: true })
    .partial()
    .extend({ organizationId: z.string(), teamId: z.string() });

export type UpdateTeamOutputSchema = z.output<typeof updateTeamSchema>;
