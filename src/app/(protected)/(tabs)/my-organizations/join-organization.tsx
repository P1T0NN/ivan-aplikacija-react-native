// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router, Stack } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { HeaderSubmitButton } from "@/components/ui/custom-components/header-submit-button/header-submit-button";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// MUTATIONS
import { joinOrganization } from "@/features/organizations/mutations/joinOrganization";

// Ask to join an organization with its 8-character code. Nothing is joined yet: the owner accepts or declines, so on
// success the screen goes back with a toast saying so. The list itself doesn't change, but its "Join request
// pending" card now shows.
export default function MyOrganizationsJoinOrganizationPage() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const [joinCode, setJoinCode] = useState("");

    const joinOrganizationMutation = useAppMutation(joinOrganization, {
        successMessage: t("MyOrganizationsJoinOrganizationPage.joinRequestSent"),
    });

    // Shared by the button at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = joinOrganizationMutation.isPending;

    const handleSendJoinRequest = () => {
        joinOrganizationMutation.mutate({ joinCode }, { onSuccess: () => router.back() });
    };

    return (
        <KeyboardFormLayout>
            <HeaderSubmitButton action="send" disabled={isSubmitDisabled} onPress={handleSendJoinRequest} />

            <Stack.Screen options={{ title: t("MyOrganizationsJoinOrganizationPage.title") }} />

            <View className="items-center gap-3">
                <View className="size-16 items-center justify-center rounded-full bg-muted">
                    <SymbolView
                        name={{ ios: "key", android: "key" }}
                        size={28}
                        tintColor={theme.foreground}
                    />
                </View>

                <View className="items-center gap-1.5">
                    <Text variant="h3" className="text-center">
                        {t("MyOrganizationsJoinOrganizationPage.heading")}
                    </Text>
                    <Text variant="muted" className="max-w-xs text-center">
                        {t("MyOrganizationsJoinOrganizationPage.description")}
                    </Text>
                </View>
            </View>

            <View className="gap-4">
                <FormInput
                    label={t("MyOrganizationsJoinOrganizationPage.joinCodeLabel")}
                    error={joinOrganizationMutation.fieldErrors.joinCode}
                    // Wide letter spacing, so an 8-character code is easy to check against what the owner sent.
                    className="h-12 text-center text-lg font-semibold tracking-[4px]"
                    value={joinCode}
                    onChangeText={setJoinCode}
                    placeholder={t("MyOrganizationsJoinOrganizationPage.joinCodePlaceholder")}
                    autoCapitalize="characters"
                    autoCorrect={false}
                    autoComplete="off"
                    autoFocus
                    maxLength={8}
                    returnKeyType="send"
                    editable={!joinOrganizationMutation.isPending}
                    onSubmitEditing={handleSendJoinRequest}
                />

                <Button
                    size="lg"
                    disabled={isSubmitDisabled}
                    onPress={handleSendJoinRequest}
                >
                    {joinOrganizationMutation.isPending && <Spinner />}
                    <Text>{t("MyOrganizationsJoinOrganizationPage.sendJoinRequest")}</Text>
                </Button>

                {/* Why the request failed (wrong code, already asked), under the button. */}
                <ErrorMessage
                    message={joinOrganizationMutation.errorMessage}
                    className="text-center"
                />
            </View>
        </KeyboardFormLayout>
    );
}
