// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";
import { GoogleLogo } from "@/features/auth/components/google-sign-in-button/google-logo";
import { SignInLoading } from "@/features/auth/components/sign-in-loading/sign-in-loading";

// MUTATIONS
import { signInWithGoogle } from "@/features/auth/mutations/signInWithGoogle";

// UTILS
import { cn } from "@/utils/cn";

type GoogleSignInButtonProps = {
    // Only changes the wording: Google sign-in creates the account when it doesn't exist yet.
    mode: "signIn" | "signUp";
};

/**
 * "Continue with Google" button, following Google's branding guidelines
 * (https://developers.google.com/identity/branding-guidelines):
 * - Light: #FFFFFF fill, 1px #747775 border, #1F1F1F text. Dark: #131314 fill, 1px #8E918F border, #E3E3E3 text.
 * - Google Sans Medium, 14/20. Standard 4-color "G", unmodified.
 * - Padding: Android 12px | G | 10px | text | 12px. iOS 16px | G | 12px | text | 16px.
 * - Rectangular shape (Google allows rectangular or pill), same size and corners as the other buttons
 *   (`Button size="lg"`), so Google is as prominent as the email option.
 *
 * SignInLoading covers the screen from the tap until the app opens. Better Auth only loads the session after the browser
 * closed, so without it the login page would show again for a moment.
 */
export function GoogleSignInButton({ mode }: GoogleSignInButtonProps) {
    const { t } = useTranslation();
    const signInWithGoogleMutation = useAppMutation(signInWithGoogle, {
        // The root layout swaps to the app once the session exists: that is the feedback.
        successMessage: null,
    });

    const { isPending: isSessionPending, error: sessionError } = authClient.useSession();

    // Back from Google, signed in. Never stuck: if the session fails to load, it isn't pending anymore.
    const hasSignedIn = signInWithGoogleMutation.data === true;
    const isLoadingSession = hasSignedIn && isSessionPending;
    const isSigningIn = signInWithGoogleMutation.isPending || isLoadingSession;
    const hasSessionFailed = hasSignedIn && sessionError !== null;

    const buttonLabel =
        mode === "signIn"
            ? t("AuthFeature.GoogleSignInButton.continueWithGoogle")
            : t("AuthFeature.GoogleSignInButton.signUpWithGoogle");

    const googleSignInErrorMessage =
        signInWithGoogleMutation.isError || hasSessionFailed ? t("ErrorMessages.Auth.GOOGLE_SIGN_IN_FAILED") : null;

    const handleSignInWithGoogle = () => {
        signInWithGoogleMutation.mutate();
    };

    return (
        <View className="gap-2">
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={buttonLabel}
                accessibilityState={{ busy: isSigningIn }}
                disabled={isSigningIn}
                onPress={handleSignInWithGoogle}
                className={cn(
                    "ios:gap-3 ios:px-4 h-11 flex-row items-center justify-center gap-[10px] rounded-md border border-[#747775] bg-[#FFFFFF] px-3 active:opacity-80 dark:border-[#8E918F] dark:bg-[#131314]",
                    isSigningIn && "opacity-60",
                )}
            >
                {isSigningIn ? (
                    <Spinner className="text-[#1F1F1F] dark:text-[#E3E3E3]" />
                ) : (
                    <GoogleLogo />
                )}
                <Text className="font-google-sans text-[14px] leading-[20px] text-[#1F1F1F] dark:text-[#E3E3E3]">
                    {buttonLabel}
                </Text>
            </Pressable>

            <ErrorMessage message={googleSignInErrorMessage} className="text-center" />

            {isSigningIn && <SignInLoading step={isLoadingSession ? "session" : "browser"} />}
        </View>
    );
}
