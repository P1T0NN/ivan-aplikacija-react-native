// LIBRARIES
import { z } from "zod";

export const loginSchema = z.object({
    // Trim and lowercase first, so " Me@Mail.com " validates and maps to the same account.
    email: z.string().trim().toLowerCase().pipe(z.email()),
});
