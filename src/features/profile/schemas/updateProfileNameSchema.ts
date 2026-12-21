// LIBRARIES
import { z } from "zod";

// SCHEMAS
import { registerSchema } from "@/features/auth/schemas/registerSchema";

// The same rule as signing up (registerSchema): a name that isn't blank once trimmed.
export const updateProfileNameSchema = registerSchema.pick({ name: true });

export type UpdateProfileNameInputSchema = z.input<typeof updateProfileNameSchema>;
export type UpdateProfileNameOutputSchema = z.output<typeof updateProfileNameSchema>;
