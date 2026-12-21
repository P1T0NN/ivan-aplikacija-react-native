// REACT NATIVE IMPORTS
import { KeyboardAvoidingView, ScrollView } from "react-native";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { ReactNode } from "react";

type KeyboardFormLayoutProps = {
    children: ReactNode;
    // "center" (default): the form sits in the middle of the screen, for short forms with a heading (sign-in, create
    // an organization). "top": it starts right under the header, for edit screens (Edit Profile).
    position?: "center" | "top";
};

// Centered: the content fills the screen (flex-grow) so it can be centered in it, and keeps clear of the status bar
// itself. Top: only as tall as the form, with a little room under the header. Its scroll view is already inset below
// the header (contentInsetAdjustmentBehavior), so filling the screen as well would make it one header taller than the
// screen, and it would scroll even when the form fits.
const POSITION_CLASSES = {
    center: "flex-grow justify-center pt-safe-offset-10",
    top: "pt-6",
};

// A full-screen form that moves up above the keyboard. Wraps the screen, not each input: it has to shift the whole
// layout. Padding on Android too: apps draw edge-to-edge there, so the window no longer resizes for the keyboard.
// Scrolls when the form is taller than the space left above the keyboard (e.g. sign-up on a small phone).
export function KeyboardFormLayout({ children, position = "center" }: KeyboardFormLayoutProps) {
    const isTop = position === "top";
    const contentInsetAdjustmentBehavior = isTop ? "automatic" : "never";

    return (
        <KeyboardAvoidingView behavior="padding" className="flex-1 bg-background">
            <ScrollView
                // A tap on a button while the keyboard is open presses it, instead of only closing the keyboard.
                keyboardShouldPersistTaps="handled"
                // A top form starts right under the header. On iOS the native header floats over the screen, so without
                // this the form would sit behind it. Not for a centered form: its own top padding already clears it.
                contentInsetAdjustmentBehavior={contentInsetAdjustmentBehavior}
                // A centered form only moves when it doesn't fit (small phone, keyboard), instead of iOS's bounce.
                // A top form keeps the bounce: turned off, iOS drops the header inset when the form fits, and the
                // form slides behind the header. Its bounce springs back, like Settings; it isn't a real scroll.
                alwaysBounceVertical={isTop}
                contentContainerClassName={cn(
                    "gap-8 px-6 pb-safe-offset-6",
                    POSITION_CLASSES[position],
                )}
            >
                {children}
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
