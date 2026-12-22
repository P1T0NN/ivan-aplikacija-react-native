// REACT IMPORTS
import { useState } from "react";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ChoiceList } from "@/components/ui/custom-components/choice-list/choice-list";
import { ControlledBottomSheet } from "@/components/ui/custom-components/controlled-bottom-sheet/controlled-bottom-sheet";
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";

// UTILS
import { changeAppearance } from "@/features/appearance/utils/changeAppearance";
import { getSavedAppearance } from "@/features/appearance/utils/getSavedAppearance";

// TYPES
import type { AppAppearance } from "@/features/appearance/types/appearanceTypes";

// The Appearance row and its System / Light / Dark sheet. Applies right away, without a reload.
export function ProfileAppearance() {
    const { t } = useTranslation();

    const [appearance, setAppearance] = useState(getSavedAppearance);
    const [isOpen, setIsOpen] = useState(false);

    const appearanceLabels: Record<AppAppearance, string> = {
        system: t("ProfilePage.ProfileAppearance.system"),
        light: t("ProfilePage.ProfileAppearance.light"),
        dark: t("ProfilePage.ProfileAppearance.dark"),
    };

    const appearanceOptions: { value: AppAppearance; label: string }[] = [
        { value: "system", label: appearanceLabels.system },
        { value: "light", label: appearanceLabels.light },
        { value: "dark", label: appearanceLabels.dark },
    ];

    const handleOpen = () => {
        setIsOpen(true);
    };

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleChangeAppearance = (nextAppearance: AppAppearance) => {
        changeAppearance(nextAppearance);
        setAppearance(nextAppearance);
        setIsOpen(false);
    };

    return (
        <>
            <ListRow
                label={t("ProfilePage.ProfileAppearance.title")}
                icon={{ ios: "circle.lefthalf.filled", android: "contrast" }}
                value={appearanceLabels[appearance]}
                accessory="select"
                onPress={handleOpen}
            />

            <ControlledBottomSheet isOpen={isOpen} onClose={handleClose}>
                <ChoiceList
                    title={t("ProfilePage.ProfileAppearance.title")}
                    options={appearanceOptions}
                    value={appearance}
                    onChange={handleChangeAppearance}
                />
            </ControlledBottomSheet>
        </>
    );
}
