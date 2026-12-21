// EXPO IMPORTS
import { Stack } from "expo-router";

// Opening a deep link straight into this group (e.g. /magic-link from the email) puts login under it,
// so going back lands on sign-in instead of closing the app.
export const unstable_settings = {
    anchor: "login",
};

// Everything in (unprotected) is signed-out only: the root layout guards this group with `Stack.Protected`.
export default function UnprotectedLayout() {
    return <Stack screenOptions={{ headerShown: false }} />;
}
