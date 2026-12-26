// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

type SheetConfirmProps = {
    // e.g. "Remove Ana from this team?"
    title: string;
    // What happens and whether it can be undone.
    description: string;
    // On the confirm button.
    label: string;
    // A red confirm button.
    destructive?: boolean;
    isPending: boolean;
    errorMessage: string | null;
    // Back to what the sheet showed before.
    onCancel: () => void;
    onConfirm: () => void;
};

// "Are you sure?" for an action in a bottom sheet, shown in the sheet itself instead of the usual dialog
// (ConfirmActionButton): on Android that opens behind a native sheet.
export function SheetConfirm({
    title,
    description,
    label,
    destructive = false,
    isPending,
    errorMessage,
    onCancel,
    onConfirm,
}: SheetConfirmProps) {
    const { t } = useTranslation();

    const confirmVariant = destructive ? "destructive" : "default";

    return (
        <View className="gap-5">
            <View className="gap-1.5">
                <Text className="text-lg font-semibold">{title}</Text>
                <Text variant="muted">{description}</Text>
            </View>

            <ErrorMessage message={errorMessage} />

            <View className="flex-row gap-3">
                <Button
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    disabled={isPending}
                    onPress={onCancel}
                >
                    <Text>{t("CustomComponents.SheetConfirm.cancel")}</Text>
                </Button>

                <Button
                    variant={confirmVariant}
                    size="lg"
                    className="flex-1"
                    disabled={isPending}
                    onPress={onConfirm}
                >
                    {isPending && <Spinner />}
                    <Text>{label}</Text>
                </Button>
            </View>
        </View>
    );
}
