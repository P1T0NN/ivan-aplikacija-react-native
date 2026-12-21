// TYPES
import type { z } from "zod";

// One message per field (the first that failed), keyed by the field's name: errors.email.
export type FieldErrors<Values> = Partial<Record<keyof Values & string, string>>;

// A ZodError as one message per top-level field. Messages are already translated (zodConfig.ts).
export function getFieldErrors<Values>(error: z.ZodError): FieldErrors<Values> {
    const errors: Record<string, string> = {};

    for (const issue of error.issues) {
        const field = issue.path[0];

        if (typeof field === "string" && !(field in errors)) errors[field] = issue.message;
    }

    return errors as FieldErrors<Values>;
}
