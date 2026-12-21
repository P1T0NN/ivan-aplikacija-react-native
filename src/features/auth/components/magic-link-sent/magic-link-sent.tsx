// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

type MagicLinkSentProps = {
    // The address the link actually went to (validated: trimmed, lowercased).
    email: string;
};

// Shown under the sign-in and sign-up forms once the magic link is sent. The form stays: pressing the button
// again sends a new link, and editing the email sends it somewhere else.
export function MagicLinkSent({ email }: MagicLinkSentProps) {
    const { t } = useTranslation();

    return (
        // Screen readers announce it when it appears.
        <Text
            accessibilityLiveRegion="polite"
            className="text-center text-sm text-muted-foreground"
        >
            {t("AuthFeature.MagicLinkSent.checkYourEmail", { email })}
        </Text>
    );
}
