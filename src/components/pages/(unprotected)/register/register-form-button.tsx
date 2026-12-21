// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";

type RegisterFormButtonProps = {
    // Disables the button and shows a spinner while the sign-up code is being sent.
    isPending: boolean;
    onPress: () => void;
};

// "Continue": sends the sign-up code (the account is created once it's entered). Stays pressable while the form is invalid: pressing it shows what's missing (registerSchema).
export function RegisterFormButton({ isPending, onPress }: RegisterFormButtonProps) {
    const { t } = useTranslation();

    return (
        <Button size="lg" disabled={isPending} onPress={onPress}>
            {isPending && <Spinner />}
            <Text>{t("RegisterPage.RegisterFormButton.continue")}</Text>
        </Button>
    );
}
