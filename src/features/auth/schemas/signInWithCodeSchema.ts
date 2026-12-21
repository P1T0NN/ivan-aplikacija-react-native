// LIBRARIES
import { z } from "zod";
import i18n from "@/lib/i18n";
import { SIGN_IN_CODE_LENGTH } from "@/lib/betterAuth/config";

// Signing in with the emailed code: the email it was sent to (already checked when the code was asked for), the code,
// and the name from the sign-up form (left out on sign-in). The code is trimmed first, so a pasted " 004271" passes.
export const signInWithCodeSchema = z.object({
    email: z.string(),
    code: z
        .string()
        .trim()
        .regex(new RegExp(`^[0-9]{${SIGN_IN_CODE_LENGTH}}$`), {
            error: () => i18n.t("ValidationMessages.signInWithCodeSchema.codeDigits", { length: SIGN_IN_CODE_LENGTH }),
        }),
    name: z.string().optional(),
});

export type SignInWithCodeInputSchema = z.input<typeof signInWithCodeSchema>;
export type SignInWithCodeOutputSchema = z.output<typeof signInWithCodeSchema>;
