// LIBRARIES
import { z } from "zod";

// CONFIG
import { MAX_LEADERBOARD_PRIZE_LENGTH } from "@/features/leaderboards/config";

// The same rules as Rust's UpdateLeaderboardRequest: a name of 1 to 50 characters, trimmed first so "  " fails, and a prize
// of up to 100. Optional because the edit form sends only what changed. A blank prize is "", which removes it.
// The whole request, so the organization and team go along too (never typed: they can't fail).
export const updateLeaderboardSchema = z.object({
    organizationId: z.string(),
    teamId: z.string(),
    name: z.string().trim().min(1).max(50).optional(),
    // Picked, never typed, so it can't fail.
    metric: z.enum(["money", "sales"]).optional(),
    prize: z.string().trim().max(MAX_LEADERBOARD_PRIZE_LENGTH).optional(),
});

export type UpdateLeaderboardOutputSchema = z.output<typeof updateLeaderboardSchema>;

// The organization's own leaderboard: the same request, without a team.
export const updateOrganizationLeaderboardSchema = updateLeaderboardSchema.omit({ teamId: true });

export type UpdateOrganizationLeaderboardOutputSchema = z.output<typeof updateOrganizationLeaderboardSchema>;
