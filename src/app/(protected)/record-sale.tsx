// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router, Stack } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { FormHeader } from "@/components/ui/custom-components/form-header/form-header";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { RecordSaleForm } from "@/components/pages/(protected)/record-sale/record-sale-form";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// QUERIES
import { fetchMySaleOrganizationsQuery } from "@/features/sales/queries/fetchMySaleOrganizationsQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// Record a sale, opened from the app's Home and from an organization's Home (?organizationId=…, only to fill it in).
// Outside [organizationId], because from the app's Home no organization is open: useCurrentOrganization() doesn't work
// here. The organizations and teams to pick from come in one request.
export default function RecordSalePage() {
    const { t } = useTranslation();

    const saleOrganizationsQuery = useQuery({
        queryKey: salesQueryKeys.mySaleOrganizations(),
        queryFn: fetchMySaleOrganizationsQuery,
    });
    const organizations = saleOrganizationsQuery.data;

    const isInNoOrganization = organizations?.length === 0;
    const hasFailedToLoad = saleOrganizationsQuery.isError && organizations === undefined;

    const handleOpenMyOrganizations = () => {
        router.dismissTo("/my-organizations");
    };

    return (
        <KeyboardFormLayout position="top">
            <Stack.Screen options={{ title: t("RecordSalePage.title") }} />

            {saleOrganizationsQuery.isPending && (
                <View className="items-center pt-6">
                    <Spinner size="large" />
                </View>
            )}

            {hasFailedToLoad && <ErrorComponent query={saleOrganizationsQuery} />}

            {isInNoOrganization && (
                <EmptyState
                    icon={{ ios: "building.2", android: "corporate_fare" }}
                    title={t("RecordSalePage.noOrganizationsTitle")}
                    description={t("RecordSalePage.noOrganizationsDescription")}
                >
                    <Button size="lg" onPress={handleOpenMyOrganizations}>
                        <Text>{t("RecordSalePage.openMyOrganizations")}</Text>
                    </Button>
                </EmptyState>
            )}

            {organizations !== undefined && !isInNoOrganization && (
                <>
                    <FormHeader
                        icon={{ ios: "banknote", android: "payments" }}
                        title={t("RecordSalePage.heading")}
                        description={t("RecordSalePage.description")}
                    />

                    <RecordSaleForm organizations={organizations} />
                </>
            )}
        </KeyboardFormLayout>
    );
}
