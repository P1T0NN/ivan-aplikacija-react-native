// EXPO IMPORTS
import { Stack, router, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationSaleFieldDeleteButton } from "@/components/pages/(protected)/(organization)/sale-fields/[fieldId]/organization-sale-field-delete-button";
import { OrganizationSaleFieldForm } from "@/components/pages/(protected)/(organization)/sale-fields/[fieldId]/organization-sale-field-form";

// QUERIES
import { fetchSaleFieldsQuery } from "@/features/sales/queries/fetchSaleFieldsQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// One custom sale field: edit or delete it. Opened from its card on the sale fields page (only with edit_organization), so
// the fields are already loaded; Rust has no request for a single one, so it's found in the list.
export default function OrganizationSaleFieldPage() {
    const { t } = useTranslation();

    const { organizationId, fieldId } = useLocalSearchParams<{
        organizationId: string;
        fieldId: string;
    }>();

    const saleFieldsQuery = useQuery({
        queryKey: salesQueryKeys.saleFields(organizationId),
        queryFn: () => fetchSaleFieldsQuery(organizationId),
    });
    const saleFields = saleFieldsQuery.data;
    const saleField = saleFields?.find(({ id }) => id === fieldId);

    const hasFailedToLoad = saleFieldsQuery.isError && saleFields === undefined;
    // Someone else deleted it meanwhile.
    const isFieldGone = saleFields !== undefined && saleField === undefined;

    const handleBackToFields = () => {
        router.back();
    };

    return (
        <KeyboardFormLayout position="top">
            <Stack.Screen options={{ title: t("OrganizationSaleFieldPage.title") }} />

            {saleFieldsQuery.isPending && <Spinner size="large" className="pt-16" />}

            {hasFailedToLoad && <ErrorComponent query={saleFieldsQuery} className="pt-16" />}

            {isFieldGone && (
                <EmptyState
                    icon={{ ios: "list.bullet.rectangle", android: "list_alt" }}
                    title={t("OrganizationSaleFieldPage.notFoundTitle")}
                    description={t("OrganizationSaleFieldPage.notFoundDescription")}
                >
                    <Button variant="outline" onPress={handleBackToFields}>
                        <Text>{t("OrganizationSaleFieldPage.backToFields")}</Text>
                    </Button>
                </EmptyState>
            )}

            {saleField && (
                <>
                    <OrganizationSaleFieldForm saleField={saleField} />

                    <OrganizationSaleFieldDeleteButton saleField={saleField} />
                </>
            )}
        </KeyboardFormLayout>
    );
}
