// COMPONENTS
import { Text } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";

type ErrorMessageProps = {
    message?: string | null;
    // e.g. "text-center" under a centered form.
    className?: string;
};

// An inline error under the button or input it belongs to. Renders nothing without a message,
// so callers pass `mutation.errorMessage` directly. For a whole screen or section failing to load, use ErrorComponent.
export function ErrorMessage({ message, className }: ErrorMessageProps) {
    if (!message) return null;

    return (
        // Screen readers announce the error when it appears.
        <Text
            accessibilityLiveRegion="polite"
            className={cn("text-sm text-destructive", className)}
        >
            {message}
        </Text>
    );
}
