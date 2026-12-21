// LIBRARIES
import { z } from "zod";
import i18n from "@/lib/i18n";

// The same rule as Rust's DeleteUserAccountRequest: the emailed code, exactly 6 digits. Trimmed first, so a pasted
// " 004271" passes.
export const deleteUserAccountSchema = z.object({
    code: z.string().trim().regex(/^[0-9]{6}$/, {
        error: () => i18n.t("ValidationMessages.deleteUserAccountSchema.sixDigits"),
    }),
});

export type DeleteUserAccountInputSchema = z.input<typeof deleteUserAccountSchema>;
export type DeleteUserAccountOutputSchema = z.output<typeof deleteUserAccountSchema>;
