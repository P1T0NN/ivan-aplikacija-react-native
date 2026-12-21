// REACT NATIVE IMPORTS
import { Platform } from "react-native";

// EXPO IMPORTS
import { Stack } from "expo-router";
import CheckIcon from "@expo/material-symbols/check.xml";
import SendIcon from "@expo/material-symbols/send.xml";

// LIBRARIES
import { useTranslation } from "react-i18next";

type HeaderSubmitAction = "save" | "create" | "send";

type HeaderSubmitButtonProps = {
    // What the form does: "save" for edit forms, "create" (a role, an organization), "send" (an invitation, a join
    // request). Short on purpose: the form's own button at the bottom says it in full.
    action: HeaderSubmitAction;
    // The same as the form's own button: `isSubmitDisabled`.
    disabled: boolean;
    // The same handler as the form's own button.
    onPress: () => void;
};

// Android's header only renders images: a check mark to save or create (Material's convention), a paper plane to send.
const ANDROID_ICONS = {
    save: CheckIcon,
    create: CheckIcon,
    send: SendIcon,
};

// The form's main action in the top-right corner of a pushed form screen, next to the form's own button at the
// bottom, so a long form can be sent without scrolling down. Render it inside the form component, so both buttons
// share one handler and one disabled state. iOS shows the bold word ("done" style); Android an icon.
export function HeaderSubmitButton({ action, disabled, onPress }: HeaderSubmitButtonProps) {
    const { t } = useTranslation();

    const androidIcon = Platform.OS === "android" ? ANDROID_ICONS[action] : undefined;
    const actionLabel = t(`CustomComponents.HeaderSubmitButton.${action}`);

    return (
        <Stack.Toolbar placement="right">
            <Stack.Toolbar.Button
                icon={androidIcon}
                variant="done"
                disabled={disabled}
                accessibilityLabel={actionLabel}
                onPress={onPress}
            >
                {actionLabel}
            </Stack.Toolbar.Button>
        </Stack.Toolbar>
    );
}
