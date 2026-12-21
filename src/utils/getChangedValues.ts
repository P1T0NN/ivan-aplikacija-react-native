// TYPES
import type { FormValue } from "@/components/ui/custom-components/form/formTypes";

// The fields of `values` that differ from `initialValues`, e.g. { name: "Ana" } when only the name changed.
export function getChangedValues<Values extends Record<string, FormValue>>(
    values: Values,
    initialValues: Values,
) {
    // SAFETY: entries are filtered from `values` unchanged, so every key and value is one of Values'.
    return Object.fromEntries(
        Object.entries(values).filter(([key, value]) => !Object.is(value, initialValues[key])),
    ) as Partial<Values>;
}
