// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";

type LoginFormButtonProps = {
    // Disables the button and shows a spinner while the sign-in code is being sent.
    isPending: boolean;
    onPress: () => void;
};

// "Continue with email": sends the sign-in code. Stays pressable while the email is invalid: pressing it shows what's
// wrong (loginSchema).
export function LoginFormButton({ isPending, onPress }: LoginFormButtonProps) {
    const { t } = useTranslation();

    return (
        <Button size="lg" disabled={isPending} onPress={onPress}>
            {isPending && <Spinner />}
            <Text>{t("LoginPage.LoginFormButton.continueWithEmail")}</Text>
        </Button>
    );
}
