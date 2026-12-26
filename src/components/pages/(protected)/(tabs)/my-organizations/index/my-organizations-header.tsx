// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { BottomSheetTrigger } from "@/components/ui/custom-components/bottom-sheet-trigger/bottom-sheet-trigger";
import { MyOrganizationsAddOptions } from "@/components/pages/(protected)/(tabs)/my-organizations/index/my-organizations-add-options";
import { MyOrganizationsPendingAlert } from "@/components/pages/(protected)/(tabs)/my-organizations/index/my-organizations-pending-alert";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

type MyOrganizationsHeaderProps = {
    // The "+" (create or join) shows only then: with none, the empty state's own buttons do the job.
    hasOrganizations: boolean;
    // Show the card under the title that opens the invitations and join requests (false while loading).
    hasPendingInvitation: boolean;
    hasPendingJoinRequest: boolean;
};

// Large title above the list, with a "+" on the right that opens a sheet to create or join an organization, and
// under it a card when an invitation or join request is waiting. LegendListOffset's summary row follows.
// iOS insets the list below the status bar by itself (contentInsetAdjustmentBehavior); Android draws edge-to-edge,
// so it gets the safe-area padding here.
export function MyOrganizationsHeader({
    hasOrganizations,
    hasPendingInvitation,
    hasPendingJoinRequest,
}: MyOrganizationsHeaderProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <View className="android:pt-safe-offset-4 gap-3 pt-4">
            <View className="flex-row items-center justify-between gap-3 px-5 pb-2">
                <Text variant="h1" className="shrink text-left">
                    {t("MyOrganizationsPage.title")}
                </Text>

                {hasOrganizations && (
                    <BottomSheetTrigger
                        trigger={
                            <SymbolView
                                name={{ ios: "plus", android: "add" }}
                                size={20}
                                tintColor={theme.secondaryForeground}
                            />
                        }
                        triggerVariant="secondary"
                        triggerSize="icon"
                        triggerClassName="rounded-full"
                        triggerAccessibilityLabel={t(
                            "MyOrganizationsPage.MyOrganizationsHeader.addOrganization",
                        )}
                    >
                        {(close) => <MyOrganizationsAddOptions close={close} />}
                    </BottomSheetTrigger>
                )}
            </View>

            <MyOrganizationsPendingAlert
                hasPendingInvitation={hasPendingInvitation}
                hasPendingJoinRequest={hasPendingJoinRequest}
            />
        </View>
    );
}
