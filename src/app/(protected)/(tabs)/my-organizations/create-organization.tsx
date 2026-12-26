// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router, Stack } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormHeader } from "@/components/ui/custom-components/form-header/form-header";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { FormSelect } from "@/components/ui/custom-components/form/form-select";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { HeaderSubmitButton } from "@/components/ui/custom-components/header-submit-button/header-submit-button";

// MUTATIONS
import { createOrganization } from "@/features/organizations/mutations/createOrganization";

// CONFIG
import {
    DEFAULT_ORGANIZATION_CURRENCY,
    ORGANIZATION_CURRENCIES,
    ORGANIZATION_TIME_ZONES,
} from "@/features/organizations/config";

// UTILS
import { getPhoneOrganizationTimeZone } from "@/features/organizations/utils/getPhoneOrganizationTimeZone";

// TYPES
import type { OrganizationCurrency, OrganizationTimeZone } from "@/features/organizations/types/organizationsTypes";

// Create an organization: its name, the currency it records sales in, and the time zone its months follow. The user
// becomes its owner; on success the list refreshes and the screen goes back to it, where the new organization already
// shows.
export default function MyOrganizationsCreateOrganizationPage() {
    const { t } = useTranslation();

    const [name, setName] = useState("");
    const [currency, setCurrency] = useState<OrganizationCurrency>(DEFAULT_ORGANIZATION_CURRENCY);
    const [timeZone, setTimeZone] = useState<OrganizationTimeZone>(getPhoneOrganizationTimeZone);

    const currencyOptions = ORGANIZATION_CURRENCIES.map((currencyOption) => ({
        value: currencyOption,
        label: t(`OrganizationsData.${currencyOption}`),
    }));

    const timeZoneOptions = ORGANIZATION_TIME_ZONES.map((timeZoneOption) => ({
        value: timeZoneOption,
        label: t(`OrganizationsData.${timeZoneOption}`),
    }));

    const createOrganizationMutation = useAppMutation(createOrganization, {
        successMessage: t("MyOrganizationsCreateOrganizationPage.organizationCreated"),
    });

    // Shared by the button at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = createOrganizationMutation.isPending;

    const handleCreateOrganization = () => {
        createOrganizationMutation.mutate(
            { name, currency, timeZone },
            { onSuccess: () => router.back() },
        );
    };

    return (
        <KeyboardFormLayout>
            <HeaderSubmitButton action="create" disabled={isSubmitDisabled} onPress={handleCreateOrganization} />

            <Stack.Screen options={{ title: t("MyOrganizationsCreateOrganizationPage.title") }} />

            <FormHeader
                icon={{ ios: "building.2", android: "corporate_fare" }}
                title={t("MyOrganizationsCreateOrganizationPage.heading")}
                description={t("MyOrganizationsCreateOrganizationPage.description")}
            />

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

                <View className="gap-2">
                    <FormSelect
                        label={t("MyOrganizationsCreateOrganizationPage.currencyLabel")}
                        error={createOrganizationMutation.fieldErrors.currency}
                        options={currencyOptions}
                        value={currency}
                        onChange={setCurrency}
                        disabled={createOrganizationMutation.isPending}
                    />

                    <Text variant="muted">
                        {t("MyOrganizationsCreateOrganizationPage.currencyDescription")}
                    </Text>
                </View>

                <View className="gap-2">
                    <FormSelect
                        label={t("MyOrganizationsCreateOrganizationPage.timeZoneLabel")}
                        error={createOrganizationMutation.fieldErrors.timeZone}
                        options={timeZoneOptions}
                        value={timeZone}
                        onChange={setTimeZone}
                        disabled={createOrganizationMutation.isPending}
                    />

                    <Text variant="muted">
                        {t("MyOrganizationsCreateOrganizationPage.timeZoneDescription")}
                    </Text>
                </View>

                <Button
                    size="lg"
                    disabled={isSubmitDisabled}
                    onPress={handleCreateOrganization}
                >
                    {createOrganizationMutation.isPending && <Spinner />}
                    <Text>{t("MyOrganizationsCreateOrganizationPage.createOrganization")}</Text>
                </Button>
            </View>
        </KeyboardFormLayout>
    );
}
