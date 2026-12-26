// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ProfileSignInMethodItem } from "@/components/pages/(protected)/(tabs)/profile/sign-in-methods/profile-sign-in-method-item";
import { ConnectGoogleButton } from "@/features/auth/components/connect-google-button/connect-google-button";
import { DisconnectGoogleButton } from "@/features/auth/components/disconnect-google-button/disconnect-google-button";
import { GoogleLogo } from "@/features/auth/components/google-sign-in-button/google-logo";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// DATA
import { authQueryKeys } from "@/features/auth/data/authQueryKeysData";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// QUERIES
import { fetchMyAccountsQuery } from "@/features/auth/queries/fetchMyAccountsQuery";

// Every way the user can sign in: an emailed code (always on), then Google with Connect or Disconnect.
export function ProfileSignInMethodsList() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const { data: session } = authClient.useSession();

    const myAccountsQuery = useQuery({
        queryKey: authQueryKeys.myAccounts(),
        queryFn: fetchMyAccountsQuery,
    });
    const myAccounts = myAccountsQuery.data;
    const googleAccount = myAccounts?.find((account) => account.providerId === "google");

    const email = session?.user.email ?? "";

    const connectionLabel = googleAccount
        ? t("ProfileSignInMethodsPage.ProfileSignInMethodsList.connected")
        : t("ProfileSignInMethodsPage.ProfileSignInMethodsList.notConnected");
    // Unknown until the accounts load.
    const googleDetail = myAccounts ? connectionLabel : "";

    const googleAction = googleAccount ? (
        <DisconnectGoogleButton accountId={googleAccount.id} />
    ) : (
        <ConnectGoogleButton />
    );

    return (
        <>
            <SectionCard footer={t("ProfileSignInMethodsPage.ProfileSignInMethodsList.safetyNote")}>
                <ProfileSignInMethodItem
                    icon={
                        <SymbolView
                            name={{ ios: "envelope", android: "mail" }}
                            size={20}
                            tintColor={theme.foreground}
                        />
                    }
                    label={t("ProfileSignInMethodsPage.ProfileSignInMethodsList.emailCode")}
                    detail={email}
                    action={
                        <Text variant="muted">
                            {t("ProfileSignInMethodsPage.ProfileSignInMethodsList.alwaysOn")}
                        </Text>
                    }
                />

                <ProfileSignInMethodItem
                    hasSeparator
                    icon={<GoogleLogo />}
                    label={t("ProfileSignInMethodsPage.ProfileSignInMethodsList.google")}
                    detail={googleDetail}
                    action={
                        <>
                            {myAccountsQuery.isPending && <Spinner />}
                            {myAccounts && googleAction}
                        </>
                    }
                />
            </SectionCard>

            {myAccountsQuery.isError && !myAccounts && <ErrorComponent query={myAccountsQuery} />}
        </>
    );
}
