// REACT NATIVE IMPORTS
import { Platform, ScrollView, View } from "react-native";

// EXPO IMPORTS
import { Stack, router } from "expo-router";
import AddIcon from "@expo/material-symbols/add.xml";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationSaleFieldsList } from "@/components/pages/(protected)/(organization)/sale-fields/index/organization-sale-fields-list";

// CONFIG
import { MAX_SALE_FIELDS } from "@/features/sales/config";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchSaleFieldsQuery } from "@/features/sales/queries/fetchSaleFieldsQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// The organization's own fields on "Record a sale" (e.g. Customer), in the order they're shown there. Opened from "Manage
// sale fields" in the organization's Settings, only with edit_organization. Tapping one opens it to edit or delete, the
// arrows move it, and the "+" in the native header adds one, up to 10.
export default function OrganizationSaleFieldsPage() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();
    const organizationId = organization.id;

    const canEditOrganization = hasOrganizationPermission(organization, "edit_organization");

    const saleFieldsQuery = useQuery({
        queryKey: salesQueryKeys.saleFields(organizationId),
        queryFn: () => fetchSaleFieldsQuery(organizationId),
        // Not without the permission: Rust would only answer 403.
        enabled: canEditOrganization,
    });
    const saleFields = saleFieldsQuery.data;

    const hasFailedToLoad = saleFieldsQuery.isError && saleFields === undefined;
    const hasNoFields = saleFields?.length === 0;
    const hasReachedLimit = saleFields !== undefined && saleFields.length >= MAX_SALE_FIELDS;
    const canAddField = saleFields !== undefined && !hasReachedLimit;

    // iOS takes SF Symbol names; Android's header only renders images, so a Material Symbols XML drawable.
    const addIcon = Platform.OS === "ios" ? "plus" : AddIcon;

    const handleCreateSaleField = () => {
        router.push({
            pathname: "/[organizationId]/sale-fields/create-sale-field",
            params: { organizationId },
        });
    };

    const screenOptions = <Stack.Screen options={{ title: t("OrganizationSaleFieldsPage.title") }} />;

    // Settings already hides the row without the permission; this is for a role that changed while the page was open.
    if (!canEditOrganization) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission />
            </>
        );
    }

    return (
        <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            className="flex-1 bg-background"
            contentContainerClassName="gap-4 px-5 pb-10 pt-4"
        >
            {screenOptions}

            {canAddField && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={addIcon}
                        accessibilityLabel={t("OrganizationSaleFieldsPage.addField")}
                        onPress={handleCreateSaleField}
                    />
                </Stack.Toolbar>
            )}

            <View className="gap-1">
                <Text className="text-lg font-semibold" numberOfLines={1}>
                    {organization.name}
                </Text>
                <Text variant="muted">{t("OrganizationSaleFieldsPage.description")}</Text>
            </View>

            {saleFieldsQuery.isPending && <Spinner size="large" className="pt-16" />}

            {hasFailedToLoad && <ErrorComponent query={saleFieldsQuery} className="pt-16" />}

            {hasNoFields && (
                <EmptyState
                    icon={{ ios: "list.bullet.rectangle", android: "list_alt" }}
                    title={t("OrganizationSaleFieldsPage.emptyTitle")}
                    description={t("OrganizationSaleFieldsPage.emptyDescription")}
                >
                    <Button size="lg" onPress={handleCreateSaleField}>
                        <Text>{t("OrganizationSaleFieldsPage.addField")}</Text>
                    </Button>
                </EmptyState>
            )}

            {saleFields !== undefined && !hasNoFields && (
                <OrganizationSaleFieldsList saleFields={saleFields} />
            )}

            {hasReachedLimit && (
                <Text variant="muted" className="text-center">
                    {t("OrganizationSaleFieldsPage.limitReached", { max: MAX_SALE_FIELDS })}
                </Text>
            )}
        </ScrollView>
    );
}
