// LIBRARIES
import { z } from "zod";

// The same rules as Rust's CreateTeamRequest: a name of 1 to 50 characters, trimmed first so "  " fails, and an
// optional description of up to 100 (Rust saves a blank one as no description).
// The whole request, so the organization goes along too (from the open organization, never typed: it can't fail).
export const createTeamSchema = z.object({
    organizationId: z.string(),
    name: z.string().trim().min(1).max(50),
    description: z.string().trim().max(100),
});

export type CreateTeamOutputSchema = z.output<typeof createTeamSchema>;
