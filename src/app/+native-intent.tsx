// TYPES
import type { NativeIntent } from "expo-router";

// The bare link our website's "back to the app" button opens ("scheme" in app.json), with nothing after it. Google
// sign-in comes back with more in its link, so it isn't matched.
const BACK_TO_APP_LINK = /^impulso:\/*$/;

// Expo Router asks this about every link that opens the app. Coming back from Stripe must leave the user on the screen
// they left, where the payment is being checked: without this, the bare link would move them to the Home tab.
// null: stay where they are. When the link starts the app (`initial`), there is no screen to stay on, so it opens normally.
export const redirectSystemPath: NonNullable<NativeIntent["redirectSystemPath"]> = ({ path, initial }) => {
    if (!initial && BACK_TO_APP_LINK.test(path)) return null;

    return path;
};
