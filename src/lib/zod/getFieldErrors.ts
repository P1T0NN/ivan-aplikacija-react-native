// TYPES
import type { z } from "zod";

// One message per field (the first that failed), keyed by the field's name: errors.email.
// A field that holds several inputs (a sale's custom fields) also has one per input: errors["fields.<id>"].
export type FieldErrors<Values> = Partial<
    Record<(keyof Values & string) | `${keyof Values & string}.${string}`, string>
>;

// A ZodError as one message per top-level field, and per input inside one, under its joined path ("fields.<id>"). Messages are already translated (zodConfig.ts).
export function getFieldErrors<Values>(error: z.ZodError): FieldErrors<Values> {
    const errors: Record<string, string> = {};

    for (const issue of error.issues) {
        const field = issue.path[0];

        if (typeof field !== "string") continue;

        for (const key of new Set([field, issue.path.join(".")])) {
            if (!(key in errors)) errors[key] = issue.message;
        }
    }

    return errors as FieldErrors<Values>;
}
