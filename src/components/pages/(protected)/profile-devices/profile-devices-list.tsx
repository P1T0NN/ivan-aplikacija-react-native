// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { RevokeMyOtherSessionsButton } from "@/features/auth/components/revoke-my-other-sessions-button/revoke-my-other-sessions-button";
import { UserSessionItemLoading } from "@/features/auth/components/user-session-item/loading/user-session-item-loading";
import { UserSessionItem } from "@/features/auth/components/user-session-item/user-session-item";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// DATA
import { authQueryKeys } from "@/features/auth/data/authQueryKeysData";

// QUERIES
import { fetchMySessionsQuery } from "@/features/auth/queries/fetchMySessionsQuery";

// Every device the user is signed in on: this one first (it's signed out with "Sign out" on Profile), then the
// others, each with "Sign out", and "Sign out of all other devices" below.
export function ProfileDevicesList() {
    const { t } = useTranslation();

    const { data: currentSession } = authClient.useSession();

    const mySessionsQuery = useQuery({
        queryKey: authQueryKeys.mySessions(),
        queryFn: fetchMySessionsQuery,
    });
    const mySessions = mySessionsQuery.data;

    // Only when there's nothing to show: a failed refetch keeps the list that's already there.
    if (mySessionsQuery.isError && !mySessions) return <ErrorComponent query={mySessionsQuery} />;

    const currentSessionId = currentSession?.session.id;

    const thisDevice = mySessions?.find((session) => session.id === currentSessionId);
    const otherDevices = mySessions?.filter((session) => session.id !== currentSessionId);
    const hasOtherDevices = otherDevices !== undefined && otherDevices.length > 0;

    return (
        <>
            <SectionCard title={t("ProfileDevicesPage.ProfileDevicesList.thisDevice")}>
                {mySessionsQuery.isPending && <UserSessionItemLoading />}

                {thisDevice && <UserSessionItem session={thisDevice} isThisDevice />}
            </SectionCard>

            <SectionCard title={t("ProfileDevicesPage.ProfileDevicesList.otherDevices")}>
                {mySessionsQuery.isPending && <UserSessionItemLoading />}

                {otherDevices?.length === 0 && (
                    <Text variant="muted" className="px-4 py-3">
                        {t("ProfileDevicesPage.ProfileDevicesList.noOtherDevices")}
                    </Text>
                )}

                {otherDevices?.map((session, index) => (
                    <View key={session.id}>
                        {index > 0 && <Separator />}

                        <UserSessionItem session={session} isThisDevice={false} />
                    </View>
                ))}
            </SectionCard>

            {hasOtherDevices && <RevokeMyOtherSessionsButton />}
        </>
    );
}
