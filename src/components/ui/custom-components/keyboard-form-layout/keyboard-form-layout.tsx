// REACT NATIVE IMPORTS
import { KeyboardAvoidingView, ScrollView } from "react-native";

// TYPES
import type { ReactNode } from "react";

// A full-screen centered form that moves up above the keyboard. Wraps the screen, not each input: it has to shift the
// whole layout. Padding on Android too: apps draw edge-to-edge there, so the window no longer resizes for the keyboard.
// Scrolls when the form is taller than the space left above the keyboard (e.g. sign-up on a small phone).
export function KeyboardFormLayout({ children }: { children: ReactNode }) {
    return (
        <KeyboardAvoidingView behavior="padding" className="flex-1 bg-background">
            <ScrollView
                // A tap on a button while the keyboard is open presses it, instead of only closing the keyboard.
                keyboardShouldPersistTaps="handled"
                contentContainerClassName="flex-grow justify-center gap-8 px-6 pt-safe-offset-10 pb-safe-offset-6"
            >
                {children}
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
