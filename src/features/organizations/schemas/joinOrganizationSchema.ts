// LIBRARIES
import { z } from "zod";

// Every join code is exactly 8 characters (Rust's RequestToJoinOrganizationRequest). Spaces around it are dropped
// and it's sent uppercased, so a code typed as " k7qm4xpa " still works.
export const joinOrganizationSchema = z.object({
    joinCode: z.string().trim().toUpperCase().length(8),
});

export type JoinOrganizationInputSchema = z.input<typeof joinOrganizationSchema>;
export type JoinOrganizationOutputSchema = z.output<typeof joinOrganizationSchema>;
