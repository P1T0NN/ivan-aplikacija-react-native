// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router, Stack } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";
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
import { MyOrganizationsCreateOrganizationAccessNotice } from "@/components/pages/(protected)/(tabs)/my-organizations/create-organization/my-organizations-create-organization-access-notice";
import { MyOrganizationsCreateOrganizationNeedsPayment } from "@/components/pages/(protected)/(tabs)/my-organizations/create-organization/my-organizations-create-organization-needs-payment";

// MUTATIONS
import { createOrganization } from "@/features/organizations/mutations/createOrganization";

// QUERIES
import { fetchMyOrganizationsQuery } from "@/features/organizations/queries/fetchMyOrganizationsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// CONFIG
import {
    DEFAULT_ORGANIZATION_CURRENCY,
    ORGANIZATION_CURRENCIES,
    ORGANIZATION_TIME_ZONES,
} from "@/features/organizations/config";

// UTILS
import { formatLongDate } from "@/utils/formatLongDate";
import { getPhoneOrganizationTimeZone } from "@/features/organizations/utils/getPhoneOrganizationTimeZone";

// TYPES
import type { OrganizationCurrency, OrganizationTimeZone } from "@/features/organizations/types/organizationsTypes";
import type { NewOrganizationAccess } from "@/features/subscriptions/types/subscriptionsTypes";

// Create an organization: its name, the currency it records sales in, and the time zone its months follow. Before they
// create it, the user sees if it gets a free trial or needs a subscription; the button says the same. The user
// becomes its owner; on success the list refreshes and the screen goes back to it, where the new organization already
// shows. Unless it has no free trial (only the user's first one gets it): then the form makes place for "Pay" or "Later".
export default function MyOrganizationsCreateOrganizationPage() {
    const { t, i18n } = useTranslation();

    const [name, setName] = useState("");
    const [currency, setCurrency] = useState<OrganizationCurrency>(DEFAULT_ORGANIZATION_CURRENCY);
    const [timeZone, setTimeZone] = useState<OrganizationTimeZone>(getPhoneOrganizationTimeZone);
    // What the user saw when they tapped the button. Creating uses up the free trial, so the refetched list already says
    // "needs payment" while this screen is still closing.
    const [submittedAccess, setSubmittedAccess] = useState<NewOrganizationAccess>();

    // The Organizations tab's first page, usually already loaded. Until it is, or if it fails, the form shows nothing about
    // paying and still works: creating the organization is what decides.
    const myOrganizationsQuery = useQuery({
        queryKey: organizationsQueryKeys.myOrganizationsPage(1),
        queryFn: () => fetchMyOrganizationsQuery(1),
    });

    const currencyOptions = ORGANIZATION_CURRENCIES.map((currencyOption) => ({
        value: currencyOption,
        label: t(`OrganizationsData.${currencyOption}`),
    }));

    const timeZoneOptions = ORGANIZATION_TIME_ZONES.map((timeZoneOption) => ({
        value: timeZoneOption,
        label: t(`OrganizationsData.${timeZoneOption}`),
    }));

    const createOrganizationMutation = useAppMutation(createOrganization, {
        // Its own below: it says until when the free trial lasts.
        successMessage: null,
        onSuccess: ({ trialEndsAt }) => {
            const createdMessage =
                trialEndsAt === null
                    ? t("MyOrganizationsCreateOrganizationPage.organizationCreated")
                    : t("MyOrganizationsCreateOrganizationPage.trialStarted", {
                          date: formatLongDate(trialEndsAt, i18n.language),
                      });

            toast.success(createdMessage);
        },
    });

    const hasSubmitted = createOrganizationMutation.isPending || createOrganizationMutation.isSuccess;
    const newOrganizationAccess = hasSubmitted ? submittedAccess : myOrganizationsQuery.data?.newOrganizationAccess;

    let submitLabel = t("MyOrganizationsCreateOrganizationPage.createOrganization");

    if (newOrganizationAccess === "trial") {
        submitLabel = t("MyOrganizationsCreateOrganizationPage.startFreeTrial");
    } else if (newOrganizationAccess === "needs_payment") {
        submitLabel = t("MyOrganizationsCreateOrganizationPage.continueToPayment");
    }

    // Shared by the button at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = createOrganizationMutation.isPending;

    const handleCreateOrganization = () => {
        setSubmittedAccess(newOrganizationAccess);
        createOrganizationMutation.mutate(
            { name, currency, timeZone },
            {
                onSuccess: ({ needsPayment }) => {
                    if (!needsPayment) router.back();
                },
            },
        );
    };

    const createdOrganization = createOrganizationMutation.data;
    const createdOrganizationValidatedInput = createOrganizationMutation.variables;

    if (createdOrganization?.needsPayment && createdOrganizationValidatedInput) {
        return (
            <KeyboardFormLayout>
                <Stack.Screen options={{ title: t("MyOrganizationsCreateOrganizationPage.title") }} />

                <MyOrganizationsCreateOrganizationNeedsPayment
                    organizationId={createdOrganization.organizationId}
                    organizationName={createdOrganizationValidatedInput.name}
                />
            </KeyboardFormLayout>
        );
    }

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

                {myOrganizationsQuery.data && newOrganizationAccess && newOrganizationAccess !== "free" && (
                    <MyOrganizationsCreateOrganizationAccessNotice
                        newOrganizationAccess={newOrganizationAccess}
                        trialInDays={myOrganizationsQuery.data.trialInDays}
                    />
                )}

                <Button
                    size="lg"
                    disabled={isSubmitDisabled}
                    onPress={handleCreateOrganization}
                >
                    {createOrganizationMutation.isPending && <Spinner />}
                    <Text>{submitLabel}</Text>
                </Button>
            </View>
        </KeyboardFormLayout>
    );
}
