// LIBRARIES
import { z } from "zod";
import i18n from "@/lib/i18n";

// CONFIG
import { ORGANIZATION_CURRENCIES, ORGANIZATION_TIME_ZONES } from "@/features/organizations/config";

// The same rules as Rust's CreateOrganizationRequest (validate_slug), so a bad name is caught before sending:
// letters (accented Latin too: Č, é, ñ), digits, spaces and hyphens, with at least one letter or digit.
// Æ, ß and Œ are refused, like Rust does: they'd become two letters in the slug.
// Rust stays the judge; this only saves a round trip.
const ALLOWED_NAME_PATTERN = /^(?!.*[ÆæßŒœ])[A-Za-z0-9\u00C0-\u024F -]+$/;
const LETTER_OR_DIGIT_PATTERN = /[A-Za-z0-9\u00C0-\u024F]/;

export const createOrganizationSchema = z.object({
    name: z
        .string()
        .trim()
        // Rust allows 2 to 57: the slug made from the name must fit 64 characters with its random suffix.
        .min(2)
        .max(57)
        .regex(ALLOWED_NAME_PATTERN, {
            error: () => i18n.t("ValidationMessages.createOrganizationSchema.allowedCharacters"),
        })
        .regex(LETTER_OR_DIGIT_PATTERN, {
            error: () => i18n.t("ValidationMessages.createOrganizationSchema.letterOrDigit"),
        }),
    // Both picked from a list, never typed, so they can't fail.
    currency: z.enum(ORGANIZATION_CURRENCIES),
    timeZone: z.enum(ORGANIZATION_TIME_ZONES),
});

export type CreateOrganizationOutputSchema = z.output<typeof createOrganizationSchema>;
