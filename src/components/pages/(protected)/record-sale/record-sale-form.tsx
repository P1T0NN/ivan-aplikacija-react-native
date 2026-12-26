// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { FormSelect } from "@/components/ui/custom-components/form/form-select";
import { HeaderSubmitButton } from "@/components/ui/custom-components/header-submit-button/header-submit-button";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { RecordSaleCustomField } from "@/components/pages/(protected)/record-sale/record-sale-custom-field";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// MUTATIONS
import { recordSale } from "@/features/sales/mutations/recordSale";

// UTILS
import { getLastOrganizationId } from "@/features/organizations/utils/getLastOrganizationId";
import { getDefaultSaleOrganization } from "@/features/sales/utils/getDefaultSaleOrganization";
import { getDefaultSaleTeam } from "@/features/sales/utils/getDefaultSaleTeam";

// TYPES
import type { SaleOrganization } from "@/features/sales/types/salesTypes";

type RecordSaleFormProps = {
    // Never empty: the screen shows something else then.
    organizations: SaleOrganization[];
};

// The organization, the team, the amount and the organization's custom fields. The organization and team are filled in when it's clear which ones are
// meant, so often only the amount is left to type. On success it goes back to where it was opened.
export function RecordSaleForm({ organizations }: RecordSaleFormProps) {
    const { t } = useTranslation();

    // Only when opened from an organization's Home.
    const { organizationId: openedFromId } = useLocalSearchParams<{ organizationId?: string }>();

    const [lastOrganizationId] = useState(getLastOrganizationId);
    // What the user picked. Undefined: nothing yet, so the default applies.
    const [pickedOrganizationId, setPickedOrganizationId] = useState<string>();
    const [pickedTeamId, setPickedTeamId] = useState<string>();
    const [amount, setAmount] = useState("");
    // What was typed into the custom fields, by field id.
    const [answers, setAnswers] = useState<Record<string, string>>({});

    const recordSaleMutation = useAppMutation(recordSale, {
        successMessage: t("RecordSalePage.RecordSaleForm.saleRecorded"),
        onSuccess: () => router.back(),
    });

    const organization =
        organizations.find(({ id }) => id === pickedOrganizationId) ??
        getDefaultSaleOrganization(organizations, openedFromId, lastOrganizationId);
    const team =
        organization?.teams.find(({ id }) => id === pickedTeamId) ?? getDefaultSaleTeam(organization);
    const hasTeams = organization !== undefined && organization.teams.length > 0;

    const organizationOptions = organizations.map(({ id, name }) => ({ value: id, label: name }));
    const teamOptions = organization?.teams.map(({ id, name }) => ({ value: id, label: name })) ?? [];

    const saleFields = organization?.fields ?? [];

    const amountLabel = organization
        ? t("RecordSalePage.RecordSaleForm.amountInCurrencyLabel", { currency: organization.currency })
        : t("RecordSalePage.RecordSaleForm.amountLabel");

    // Shared by the button at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = recordSaleMutation.isPending;

    const handleChangeOrganization = (nextOrganizationId: string) => {
        setPickedOrganizationId(nextOrganizationId);
        // It belongs to the previous organization.
        setPickedTeamId(undefined);
    };

    const handleChangeAnswer = (saleFieldId: string, answer: string) => {
        setAnswers((previousAnswers) => ({ ...previousAnswers, [saleFieldId]: answer }));
    };

    const handleRecordSale = () => {
        // "" is "not picked yet", which the schema refuses; null is "in no team here", which is allowed.
        const teamId = hasTeams ? (team?.id ?? "") : null;

        const fields = saleFields.map((saleField) => ({
            saleField,
            answer: answers[saleField.id] ?? "",
        }));

        recordSaleMutation.mutate({ organizationId: organization?.id ?? "", teamId, amount, fields });
    };

    return (
        <View className="gap-6">
            <HeaderSubmitButton action="save" disabled={isSubmitDisabled} onPress={handleRecordSale} />

            <FormSelect
                label={t("RecordSalePage.RecordSaleForm.organizationLabel")}
                error={recordSaleMutation.fieldErrors.organizationId}
                options={organizationOptions}
                value={organization?.id}
                onChange={handleChangeOrganization}
                placeholder={t("RecordSalePage.RecordSaleForm.organizationPlaceholder")}
                disabled={recordSaleMutation.isPending}
            />

            {/* Without a team in the organization there is nothing to pick. */}
            {hasTeams && (
                <FormSelect
                    label={t("RecordSalePage.RecordSaleForm.teamLabel")}
                    error={recordSaleMutation.fieldErrors.teamId}
                    options={teamOptions}
                    value={team?.id}
                    onChange={setPickedTeamId}
                    placeholder={t("RecordSalePage.RecordSaleForm.teamPlaceholder")}
                    disabled={recordSaleMutation.isPending}
                />
            )}

            <FormInput
                label={amountLabel}
                error={recordSaleMutation.fieldErrors.amount}
                className="h-11"
                value={amount}
                onChangeText={setAmount}
                placeholder={t("RecordSalePage.RecordSaleForm.amountPlaceholder")}
                keyboardType="decimal-pad"
                // As long as Rust's highest amount: 100000000.00.
                maxLength={12}
                editable={!recordSaleMutation.isPending}
            />

            {/* The organization's own fields, in its order. */}
            {saleFields.map((saleField) => (
                <RecordSaleCustomField
                    key={saleField.id}
                    saleField={saleField}
                    answer={answers[saleField.id] ?? ""}
                    onAnswerChange={handleChangeAnswer}
                    error={recordSaleMutation.fieldErrors[`fields.${saleField.id}`]}
                    disabled={recordSaleMutation.isPending}
                />
            ))}

            <View className="gap-4">
                <Button size="lg" disabled={isSubmitDisabled} onPress={handleRecordSale}>
                    {recordSaleMutation.isPending && <Spinner />}
                    <Text>{t("RecordSalePage.RecordSaleForm.recordSale")}</Text>
                </Button>

                {/* Why it failed (not a member or in the team anymore), under the button. */}
                <ErrorMessage message={recordSaleMutation.errorMessage} className="text-center" />
            </View>
        </View>
    );
}
