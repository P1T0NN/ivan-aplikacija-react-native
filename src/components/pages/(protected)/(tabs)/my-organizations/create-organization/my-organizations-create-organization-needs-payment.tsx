// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { useNavigation } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormHeader } from "@/components/ui/custom-components/form-header/form-header";
import { StripePageButton } from "@/features/subscriptions/components/stripe-page-button/stripe-page-button";

type MyOrganizationsCreateOrganizationNeedsPaymentProps = {
    organizationId: string;
    organizationName: string;
};

// Takes the place of the form once an organization without a free trial is created: it exists, but it's locked until it's
// paid for. "Pay" opens Stripe, and goes back to the list once the payment arrived. "Later" goes back right away: the
// list has it as a locked card, with its own "Pay".
export function MyOrganizationsCreateOrganizationNeedsPayment({
    organizationId,
    organizationName,
}: MyOrganizationsCreateOrganizationNeedsPaymentProps) {
    const { t } = useTranslation();

    // Not `router`: the payment can arrive while the user looks at another tab, and router.back() would close whatever is
    // open there. This always closes this screen.
    const navigation = useNavigation();

    const handleBackToOrganizations = () => {
        navigation.goBack();
    };

    const handlePaymentArrived = () => {
        toast.success(
            t("MyOrganizationsCreateOrganizationPage.MyOrganizationsCreateOrganizationNeedsPayment.organizationOpen", {
                organizationName,
            }),
        );
        handleBackToOrganizations();
    };

    return (
        <>
            <FormHeader
                icon={{ ios: "lock", android: "lock" }}
                title={t("MyOrganizationsCreateOrganizationPage.MyOrganizationsCreateOrganizationNeedsPayment.title", {
                    organizationName,
                })}
                description={t(
                    "MyOrganizationsCreateOrganizationPage.MyOrganizationsCreateOrganizationNeedsPayment.description",
                )}
            />

            <View className="gap-3">
                <StripePageButton
                    organizationId={organizationId}
                    stripePage="checkout"
                    label={t("SubscriptionsData.pay")}
                    size="lg"
                    onPaymentArrived={handlePaymentArrived}
                />

                <Button size="lg" variant="outline" onPress={handleBackToOrganizations}>
                    <Text>
                        {t("MyOrganizationsCreateOrganizationPage.MyOrganizationsCreateOrganizationNeedsPayment.later")}
                    </Text>
                </Button>
            </View>
        </>
    );
}
