// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES, isSupportedLanguage } from "@/lib/i18n/config";
import { changeAppLanguage, getDeviceLanguage, getSavedLanguage } from "@/lib/i18n/language";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ChoiceList } from "@/components/ui/custom-components/choice-list/choice-list";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";

// TYPES
import type { AppLanguage } from "@/lib/i18n/config";

// Every supported language in its own name ("Srpski", not "Serbian"), so people can find theirs even in a
// language they can't read.
const LANGUAGE_OPTIONS = Object.keys(SUPPORTED_LANGUAGES)
    .filter(isSupportedLanguage)
    .map((code) => ({ value: code, label: SUPPORTED_LANGUAGES[code] }));

// Saves the pick and reloads the app into it. Here, not in a feature: the language belongs to lib/i18n.
const changeLanguage = appMutationOptions({ mutationFn: changeAppLanguage });

// Sheet content for picking the app's language: "Phone language" (the default) or one of ours. Picking one saves
// it and reloads the app (changeAppLanguage). Open it from a ControlledBottomSheet or BottomSheetTrigger.
export function LanguageSelector() {
    const { t } = useTranslation();

    const changeLanguageMutation = useAppMutation(changeLanguage, {
        // The app reloads into the new language, which is the feedback.
        successMessage: null,
    });

    const languageChoiceOptions: { value: AppLanguage | null; label: string }[] = [
        {
            value: null,
            label: t("CustomComponents.LanguageSelector.phoneLanguage", {
                language: SUPPORTED_LANGUAGES[getDeviceLanguage()],
            }),
        },
        ...LANGUAGE_OPTIONS,
    ];

    return (
        <View className="gap-4">
            <ChoiceList
                title={t("CustomComponents.LanguageSelector.title")}
                options={languageChoiceOptions}
                value={getSavedLanguage()}
                onChange={changeLanguageMutation.mutate}
                disabled={changeLanguageMutation.isPending}
            />

            {changeLanguageMutation.isPending && <Spinner />}
        </View>
    );
}
