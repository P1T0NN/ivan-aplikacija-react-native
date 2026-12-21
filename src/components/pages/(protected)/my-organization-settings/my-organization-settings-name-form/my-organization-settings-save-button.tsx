// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";

type MyOrganizationSettingsSaveButtonProps = {
    // Something in the form changed (useFormChanges' isDirty): Save is disabled until then.
    isDirty: boolean;
    // The save is running: spinner, and disabled so it isn't sent twice.
    isPending: boolean;
    onPress: () => void;
};

// The name form's "Save". The form keeps the mutation; this only shows its state.
export function MyOrganizationSettingsSaveButton({
    isDirty,
    isPending,
    onPress,
}: MyOrganizationSettingsSaveButtonProps) {
    const { t } = useTranslation();

    return (
        <Button disabled={!isDirty || isPending} onPress={onPress}>
            {isPending && <Spinner />}
            <Text>{t("MyOrganizationSettingsPage.MyOrganizationSettingsSaveButton.save")}</Text>
        </Button>
    );
}
