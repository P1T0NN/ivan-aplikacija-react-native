// REACT IMPORTS
import { useEffect, useState } from "react";

// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import * as Clipboard from "expo-clipboard";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { ReactNode } from "react";

type CopyButtonProps = {
    // What goes on the clipboard.
    value: string;
    // What's shown, e.g. the code in large letters. The "Tap to copy" / "Copied" line follows it.
    children: ReactNode;
    // For screen readers, e.g. "Join code K7QM4XPA. Copy". Left out: "Copy K7QM4XPA".
    accessibilityLabel?: string;
    className?: string;
    // Added while it says "Copied", e.g. a solid border instead of a dashed one.
    copiedClassName?: string;
};

// How long it says "Copied" before going back to "Tap to copy".
const COPIED_FEEDBACK_MS = 2000;

// Anything the user may want to paste somewhere else (a join code, an email): the whole thing is one tap target, and
// tapping copies `value`. A line under it says "Tap to copy", then "Copied" with a check for a moment, so the user
// knows it worked without reading letters out. No toast: Android 13+ already shows its own "copied" popup.
export function CopyButton({
    value,
    children,
    accessibilityLabel,
    className,
    copiedClassName,
}: CopyButtonProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const [isCopied, setIsCopied] = useState(false);

    // Back to "Tap to copy" after a moment. Cleared on unmount and on a tap that copies again.
    useEffect(() => {
        if (!isCopied) return;

        const timeoutId = setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_MS);
        return () => clearTimeout(timeoutId);
    }, [isCopied]);

    const hintLabel = isCopied
        ? t("CustomComponents.CopyButton.copied")
        : t("CustomComponents.CopyButton.tapToCopy");
    const hintIcon = isCopied
        ? ({ ios: "checkmark.circle.fill", android: "check_circle" } as const)
        : ({ ios: "doc.on.doc", android: "content_copy" } as const);
    const hintColor = isCopied ? theme.foreground : theme.mutedForeground;
    const copyAccessibilityLabel =
        accessibilityLabel ?? t("CustomComponents.CopyButton.copyValue", { value });

    const handleCopy = async () => {
        await Clipboard.setStringAsync(value);
        setIsCopied(true);
    };

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={copyAccessibilityLabel}
            onPress={handleCopy}
            className={cn("gap-2 active:opacity-70", className, isCopied && copiedClassName)}
        >
            {children}

            {/* Announced by screen readers when it turns into "Copied". */}
            <View accessibilityLiveRegion="polite" className="flex-row items-center gap-1.5">
                <SymbolView name={hintIcon} size={14} tintColor={hintColor} />
                <Text
                    className={cn(
                        "text-sm",
                        isCopied ? "font-medium text-foreground" : "text-muted-foreground",
                    )}
                >
                    {hintLabel}
                </Text>
            </View>
        </Pressable>
    );
}
