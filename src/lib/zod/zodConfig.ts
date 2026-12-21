// LIBRARIES
import { z } from "zod";
import i18n from "@/lib/i18n";

// Zod reports formats and types as any string, so these are looked up with getKey (undefined for unknown ones).
// Translation keys, not text: they're translated when a value fails, in the app's current language.
const FORMAT_MESSAGE_KEYS = {
    email: "ValidationMessages.Zod.enterAValidEmailAddress",
    url: "ValidationMessages.Zod.enterAValidURL",
    uuid: "ValidationMessages.Zod.invalidID",
    e164: "ValidationMessages.Zod.enterAValidPhoneNumber",
    datetime: "ValidationMessages.Zod.enterAValidDateAndTime",
    date: "ValidationMessages.Zod.enterAValidDate",
    time: "ValidationMessages.Zod.enterAValidTime",
} as const;

const TYPE_NAME_KEYS = {
    string: "ValidationMessages.Zod.text",
    number: "ValidationMessages.Zod.aNumber",
    int: "ValidationMessages.Zod.aWholeNumber",
    boolean: "ValidationMessages.Zod.trueOrFalse",
    date: "ValidationMessages.Zod.aDate",
    array: "ValidationMessages.Zod.aList",
} as const;

function getKey<Keys extends Record<string, string>>(
    keys: Keys,
    name: string,
): Keys[keyof Keys] | undefined {
    return Object.hasOwn(keys, name) ? keys[name as keyof Keys] : undefined;
}

// One place that turns Zod's default (English, developer-facing) errors into translated, human-readable ones.
// z.config is global, so importing this file once (first thing in src/app/_layout.tsx) applies it to every
// `import { z } from "zod"`. Returning undefined falls back to Zod's default message.
z.config({
    customError: (iss) => {
        switch (iss.code) {
            case "invalid_type": {
                if (iss.input === undefined || iss.input === null)
                    return i18n.t("ValidationMessages.Zod.thisFieldIsRequired");

                const typeNameKey = getKey(TYPE_NAME_KEYS, iss.expected);
                const typeName = typeNameKey ? i18n.t(typeNameKey) : iss.expected;

                return i18n.t("ValidationMessages.Zod.mustBeValue", { value: typeName });
            }

            case "too_small": {
                const min = Number(iss.minimum);

                if (iss.origin === "string") {
                    return min === 1
                        ? i18n.t("ValidationMessages.Zod.thisFieldIsRequired")
                        : i18n.t("ValidationMessages.Zod.mustBeAtLeastValueCharacters", { min });
                }
                if (iss.origin === "array" || iss.origin === "set") {
                    return i18n.t("ValidationMessages.Zod.selectAtLeastValue", { min });
                }

                return iss.inclusive
                    ? i18n.t("ValidationMessages.Zod.mustBeAtLeastValue", { min })
                    : i18n.t("ValidationMessages.Zod.mustBeGreaterThanValue", { min });
            }

            case "too_big": {
                const max = Number(iss.maximum);

                if (iss.origin === "string") {
                    return i18n.t("ValidationMessages.Zod.mustBeAtMostValueCharacters", { max });
                }
                if (iss.origin === "array" || iss.origin === "set") {
                    return i18n.t("ValidationMessages.Zod.selectAtMostValue", { max });
                }

                return iss.inclusive
                    ? i18n.t("ValidationMessages.Zod.mustBeAtMostValue", { max })
                    : i18n.t("ValidationMessages.Zod.mustBeLessThanValue", { max });
            }

            case "invalid_format": {
                const formatKey = getKey(FORMAT_MESSAGE_KEYS, iss.format);

                return i18n.t(formatKey ?? "ValidationMessages.Zod.invalidFormat");
            }

            case "invalid_value":
                return i18n.t("ValidationMessages.Zod.chooseOneOfTheAvailableOptions");

            case "not_multiple_of":
                return i18n.t("ValidationMessages.Zod.mustBeAMultipleOfValue", {
                    value: String(iss.divisor),
                });

            default:
                return undefined;
        }
    },
});
