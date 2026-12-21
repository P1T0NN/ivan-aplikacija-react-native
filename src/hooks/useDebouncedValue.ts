// REACT IMPORTS
import { useEffect, useState } from "react";

// `value`, but only once it has stopped changing for `delayInMilliseconds`. For search fields: the screen shows every
// keystroke, while the request (whose query key uses the debounced value) only goes out when the user pauses.
export function useDebouncedValue<Value>(value: Value, delayInMilliseconds = 300) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timeout = setTimeout(() => setDebouncedValue(value), delayInMilliseconds);

        // A new value before the delay is up cancels the pending one, so only the last value lands.
        return () => clearTimeout(timeout);
    }, [value, delayInMilliseconds]);

    return debouncedValue;
}
