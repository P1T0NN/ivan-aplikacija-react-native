// LIBRARIES
import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().trim().min(1),
    // Trim and lowercase first, so " Me@Mail.com " validates and maps to the same account.
    email: z.string().trim().toLowerCase().pipe(z.email()),
});
