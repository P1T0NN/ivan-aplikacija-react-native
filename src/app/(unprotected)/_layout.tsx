// EXPO IMPORTS
import { Stack } from "expo-router";

// Everything in (unprotected) is signed-out only (login, register): the root layout guards this group with
// `Stack.Protected`. Signing in happens on these screens with an emailed code, so no link ever opens one of them.
export default function UnprotectedLayout() {
    return <Stack screenOptions={{ headerShown: false }} />;
}
