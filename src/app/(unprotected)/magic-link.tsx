// REACT IMPORTS
import { useEffect, useRef } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { useLocalSearchParams, useRouter } from "expo-router";

// LIBRARIES
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";

// MUTATIONS
import { verifyMagicLinkMutationFn } from "@/features/auth/mutations/verifyMagicLinkMutationFn";

/**
 * Where the magic link email lands in the app (`/magic-link?token=…`). It signs the user in with the token.
 * There is no navigation on success: once the session exists, the root layout's guard swaps this screen for
 * the app.
 */
export default function MagicLinkPage() {
    const { t } = useTranslation();
    const router = useRouter();
    const { token } = useLocalSearchParams<{ token?: string }>();
    // SYSTEM DESIGN: plain useMutation, not useAppMutation. This screen is itself the error state ("invalid or expired
    // link"), so useAppMutation's error toast would only repeat it with a vaguer, generic message.
    // To switch, use useAppMutation and drop the invalid-link view.
    const verifyMagicLinkMutation = useMutation({
        mutationFn: verifyMagicLinkMutationFn,
    });
    // useMutation keeps `mutate` stable, so the effect below doesn't re-run on every render.
    const verifyMagicLinkMutate = verifyMagicLinkMutation.mutate;
    // A token works once: never send it twice, even if the effect runs again.
    const hasVerifiedTokenRef = useRef(false);

    useEffect(() => {
        if (!token || hasVerifiedTokenRef.current) return;

        hasVerifiedTokenRef.current = true;
        verifyMagicLinkMutate(token);
    }, [token, verifyMagicLinkMutate]);

    const isLinkInvalid = !token || verifyMagicLinkMutation.isError;

    const handleBackToLogin = () => {
        router.replace("/login");
    };

    return (
        <View className="flex-1 items-center justify-center gap-6 bg-background px-6">
            {isLinkInvalid ? (
                <>
                    <Text className="text-center text-lg">{t("MagicLinkPage.invalidLink")}</Text>
                    <Button size="lg" onPress={handleBackToLogin}>
                        <Text>{t("MagicLinkPage.backToLogin")}</Text>
                    </Button>
                </>
            ) : (
                <>
                    <Spinner />
                    <Text className="text-muted-foreground">{t("MagicLinkPage.signingIn")}</Text>
                </>
            )}
        </View>
    );
}
