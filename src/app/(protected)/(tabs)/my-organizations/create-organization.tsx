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

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// MUTATIONS
import { createOrganization } from "@/features/organizations/mutations/createOrganization";

// Create an organization: one name field. The user becomes its owner; on success the list refreshes and the screen
// goes back to it, where the new organization already shows.
export default function MyOrganizationsCreateOrganizationPage() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const [name, setName] = useState("");

    const createOrganizationMutation = useAppMutation(createOrganization, {
        successMessage: t("MyOrganizationsCreateOrganizationPage.organizationCreated"),
    });

    const handleCreateOrganization = () => {
        createOrganizationMutation.mutate({ name }, { onSuccess: () => router.back() });
    };

    return (
        <KeyboardFormLayout>
            <Stack.Screen options={{ title: t("MyOrganizationsCreateOrganizationPage.title") }} />

            <View className="items-center gap-3">
                <View className="size-16 items-center justify-center rounded-full bg-muted">
                    <SymbolView
                        name={{ ios: "building.2", android: "corporate_fare" }}
                        size={28}
                        tintColor={theme.foreground}
                    />
                </View>

                <View className="items-center gap-1.5">
                    <Text variant="h3" className="text-center">
                        {t("MyOrganizationsCreateOrganizationPage.heading")}
                    </Text>
                    <Text variant="muted" className="max-w-xs text-center">
                        {t("MyOrganizationsCreateOrganizationPage.description")}
                    </Text>
                </View>
            </View>

            <View className="gap-4">
                <FormInput
                    label={t("MyOrganizationsCreateOrganizationPage.nameLabel")}
                    error={createOrganizationMutation.fieldErrors.name}
                    className="h-11"
                    value={name}
                    onChangeText={setName}
                    placeholder={t("MyOrganizationsCreateOrganizationPage.namePlaceholder")}
                    autoCapitalize="words"
                    autoFocus
                    maxLength={57}
                    returnKeyType="done"
                    editable={!createOrganizationMutation.isPending}
                    onSubmitEditing={handleCreateOrganization}
                />

                <Button
                    size="lg"
                    disabled={createOrganizationMutation.isPending}
                    onPress={handleCreateOrganization}
                >
                    {createOrganizationMutation.isPending && <Spinner />}
                    <Text>{t("MyOrganizationsCreateOrganizationPage.createOrganization")}</Text>
                </Button>
            </View>
        </KeyboardFormLayout>
    );
}
