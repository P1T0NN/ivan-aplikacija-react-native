// REACT IMPORTS
import { useState } from "react";

// UTILS
import { getChangedValues } from "@/utils/getChangedValues";

// TYPES
import type { FormValue } from "@/components/ui/custom-components/form/formTypes";

// Any edit form: the current values, which ones changed (send only those), and isDirty for enabling Save.
// Compared with the initialValues of the current render, so once a save refreshes them (e.g. the session),
// the form is clean again on its own.
export function useFormChanges<Values extends Record<string, FormValue>>(initialValues: Values) {
    const [values, setValues] = useState(initialValues);

    const changes = getChangedValues(values, initialValues);
    const isDirty = Object.keys(changes).length > 0;

    const setValue = <Key extends keyof Values>(key: Key, value: Values[Key]) => {
        setValues((previous) => ({ ...previous, [key]: value }));
    };

    // After a save, pass what was saved: the form is clean even before the refreshed initialValues arrive.
    const reset = (nextValues: Values = initialValues) => {
        setValues(nextValues);
    };

    return { values, setValue, changes, isDirty, reset };
}
