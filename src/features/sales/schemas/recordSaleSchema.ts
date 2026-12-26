// LIBRARIES
import { z } from "zod";
import i18n from "@/lib/i18n";

// CONFIG
import { MAX_SALE_FIELD_ANSWER_LENGTH } from "@/features/sales/config";

// TYPES
import type { SaleField } from "@/features/sales/types/salesTypes";

// Digits, then at most two decimals after a dot or a comma (iOS shows the one of the phone's region). "1,250" is refused
// instead of guessed: it could mean 1250 or 1.25.
const AMOUNT_PATTERN = /^\d+([.,]\d{1,2})?$/;
// Rust's limit, in cents: 100,000,000.00.
const MAX_AMOUNT_IN_CENTS = 10_000_000_000;

// "12.5" -> 1250. From the digits, not 12.5 * 100: decimals aren't exact in JavaScript (1.15 * 100 is 114.99999999999999).
function toCents(amount: string) {
    const [whole, decimals = ""] = amount.split(/[.,]/);

    return Number(whole) * 100 + Number(decimals.padEnd(2, "0"));
}

const amountRangeError = () => i18n.t("ValidationMessages.recordSaleSchema.amountRange");

// What was typed into one custom field, next to the field itself, whose rules decide what's allowed.
type TypedSaleFieldAnswer = { saleField: SaleField; answer: string };

// The same rules as Rust's check_sale_field_answer. The message for what's wrong, or null.
function getSaleFieldAnswerError({ saleField, answer }: TypedSaleFieldAnswer) {
    if (answer === "") return saleField.isOptional ? null : i18n.t("ValidationMessages.Zod.thisFieldIsRequired");

    if (answer.length > MAX_SALE_FIELD_ANSWER_LENGTH) {
        return i18n.t("ValidationMessages.Zod.mustBeAtMostValueCharacters", { max: MAX_SALE_FIELD_ANSWER_LENGTH });
    }

    if (saleField.type === "number" && !/^[0-9]+$/.test(answer)) {
        return i18n.t("ValidationMessages.recordSaleSchema.onlyDigits");
    }

    if (saleField.type === "text" && /[0-9]/.test(answer)) {
        return i18n.t("ValidationMessages.recordSaleSchema.noDigits");
    }

    return null;
}

// The same rules as Rust's RecordSaleRequest. The amount is typed as text and comes out in cents.
export const recordSaleSchema = z.object({
    // "" while nothing is picked.
    organizationId: z.string().min(1),
    // "" while nothing is picked; null when the user is in no team of the organization, the only time Rust allows none.
    teamId: z.string().min(1).nullable(),
    amount: z
        .string()
        .trim()
        .min(1)
        .regex(AMOUNT_PATTERN, {
            error: () => i18n.t("ValidationMessages.recordSaleSchema.amountFormat"),
        })
        .transform(toCents)
        .pipe(
            z
                .number()
                .min(1, { error: amountRangeError })
                .max(MAX_AMOUNT_IN_CENTS, { error: amountRangeError }),
        ),
    // Every custom field of the organization with what was typed. Comes out as Rust takes it: { "<field id>": "Ana" },
    // without the blank ones. Each error is under its field's id: fieldErrors["fields.<id>"].
    fields: z
        .array(z.custom<TypedSaleFieldAnswer>())
        .transform((answers) =>
            answers.map(({ saleField, answer }) => ({ saleField, answer: answer.trim() })),
        )
        .superRefine((answers, context) => {
            for (const saleFieldAnswer of answers) {
                const message = getSaleFieldAnswerError(saleFieldAnswer);

                if (message !== null) {
                    context.addIssue({ code: "custom", path: [saleFieldAnswer.saleField.id], message });
                }
            }
        })
        .transform((answers) =>
            Object.fromEntries(
                answers
                    .filter(({ answer }) => answer !== "")
                    .map(({ saleField, answer }) => [saleField.id, answer]),
            ),
        ),
});

export type RecordSaleOutputSchema = z.output<typeof recordSaleSchema>;
