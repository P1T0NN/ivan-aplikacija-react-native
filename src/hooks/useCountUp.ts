// REACT IMPORTS
import { useEffect, useEffectEvent, useState } from "react";

// LIBRARIES
import { useReducedMotion } from "react-native-reanimated";

const COUNT_DURATION_MS = 900;

// A whole number that counts up to `target`: from 0 when the component appears, and from the number showing when the target
// changes later. Fast first, then slower. With "Reduce motion" on in the phone's settings it's the target right away.
export function useCountUp(target: number, delay = 0) {
    const isMotionReduced = useReducedMotion();
    const [shownNumber, setShownNumber] = useState(0);

    const getShownNumber = useEffectEvent(() => shownNumber);

    useEffect(() => {
        if (isMotionReduced) return;

        const startNumber = getShownNumber();
        const startTime = performance.now() + delay;
        let frame = requestAnimationFrame(showNextNumber);

        function showNextNumber() {
            const elapsed = (performance.now() - startTime) / COUNT_DURATION_MS;
            const progress = Math.min(Math.max(elapsed, 0), 1);
            const easedProgress = 1 - (1 - progress) ** 3;

            setShownNumber(Math.round(startNumber + (target - startNumber) * easedProgress));

            if (progress < 1) frame = requestAnimationFrame(showNextNumber);
        }

        return () => cancelAnimationFrame(frame);
    }, [target, delay, isMotionReduced]);

    return isMotionReduced ? target : shownNumber;
}
