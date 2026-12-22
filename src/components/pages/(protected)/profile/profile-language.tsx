// REACT IMPORTS
import { useState } from "react";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n/config";
import { getAppLanguage } from "@/lib/i18n/language";

// COMPONENTS
import { ControlledBottomSheet } from "@/components/ui/custom-components/controlled-bottom-sheet/controlled-bottom-sheet";
import { LanguageSelector } from "@/components/ui/custom-components/language-selector/language-selector";
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";

// The Language row, showing the current one in its own name, and its LanguageSelector sheet. Picking one saves it and
// reloads the app into it, so the row needs no state for the current value.
export function ProfileLanguage() {
    const { t } = useTranslation();

    const [isOpen, setIsOpen] = useState(false);

    const currentLanguageName = SUPPORTED_LANGUAGES[getAppLanguage()];

    const handleOpen = () => {
        setIsOpen(true);
    };

    const handleClose = () => {
        setIsOpen(false);
    };

    return (
        <>
            <ListRow
                hasSeparator
                label={t("ProfilePage.ProfileLanguage.title")}
                icon={{ ios: "globe", android: "language" }}
                value={currentLanguageName}
                accessory="select"
                onPress={handleOpen}
            />

            <ControlledBottomSheet isOpen={isOpen} onClose={handleClose}>
                <LanguageSelector />
            </ControlledBottomSheet>
        </>
    );
}
