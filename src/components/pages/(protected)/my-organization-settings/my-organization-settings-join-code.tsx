// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { CopyButton } from "@/components/ui/custom-components/copy-button/copy-button";
import { ShareButton } from "@/components/ui/custom-components/share-button/share-button";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { MyOrganizationSettingsRegenerateJoinCodeButton } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-regenerate-join-code-button";

// QUERIES
import { fetchOrganizationJoinCodeQuery } from "@/features/organizations/queries/fetchOrganizationJoinCodeQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationSettingsJoinCodeProps = {
    organization: OrganizationDetails;
};

// The join code people type to ask to join (needs edit_organization: Rust only shows it to whoever may regenerate
// it; the screen decides whether this shows). The whole code card copies it on a tap (CopyButton), so nobody has to
// read the letters out. Share opens the system sheet with a ready message. "New code" asks first, since the old one
// stops working.
export function MyOrganizationSettingsJoinCode({ organization }: MyOrganizationSettingsJoinCodeProps) {
    const { t } = useTranslation();

    const joinCodeQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationJoinCode(organization.id),
        queryFn: () => fetchOrganizationJoinCodeQuery(organization.id),
    });
    const joinCode = joinCodeQuery.data;

    return (
        <View className="gap-2">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("MyOrganizationSettingsPage.MyOrganizationSettingsJoinCode.title")}
            </Text>

            <View className="gap-4 rounded-2xl border border-border bg-card p-4">
                <Text variant="muted">
                    {t("MyOrganizationSettingsPage.MyOrganizationSettingsJoinCode.description")}
                </Text>

                {joinCodeQuery.isPending && <Skeleton className="h-24 rounded-xl" />}

                {joinCodeQuery.isError && <ErrorComponent query={joinCodeQuery} />}

                {joinCode !== undefined && (
                    <>
                        <CopyButton
                            value={joinCode}
                            accessibilityLabel={t(
                                "MyOrganizationSettingsPage.MyOrganizationSettingsJoinCode.copyAccessibilityLabel",
                                { joinCode },
                            )}
                            className="items-center rounded-xl border border-dashed border-border bg-muted/40 px-4 py-5"
                            copiedClassName="border-solid border-foreground/40"
                        >
                            {/* Spaced out and selectable off, so it reads like a code, letter by letter. */}
                            <Text
                                selectable={false}
                                className="text-3xl font-bold tracking-[0.3em]"
                                numberOfLines={1}
                                adjustsFontSizeToFit
                            >
                                {joinCode}
                            </Text>
                        </CopyButton>

                        <View className="flex-row gap-3">
                            <View className="flex-1">
                                <ShareButton
                                    message={t(
                                        "MyOrganizationSettingsPage.MyOrganizationSettingsJoinCode.shareMessage",
                                        { organizationName: organization.name, joinCode },
                                    )}
                                />
                            </View>

                            <View className="flex-1">
                                <MyOrganizationSettingsRegenerateJoinCodeButton
                                    organizationId={organization.id}
                                />
                            </View>
                        </View>
                    </>
                )}
            </View>
        </View>
    );
}
