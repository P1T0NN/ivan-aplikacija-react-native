// TYPES
import type { ParseKeys } from "i18next";
import type { AppError } from "@/lib/neverthrow/appError";
import type { HttpAppErrorWithMessageKeys } from "@/features/errors/types/errorsTypes";

const APP_ERROR_TYPES = new Set<string>(["network", "http", "parse"]);

function isAppError(error: unknown): error is AppError {
    return (
        typeof error === "object" &&
        error !== null &&
        "type" in error &&
        APP_ERROR_TYPES.has(String(error.type))
    );
}

// A failed request whose mutationFn attached the feature's own messages (throwAppError).
function hasMessageKeysByStatus(error: unknown): error is HttpAppErrorWithMessageKeys {
    return isAppError(error) && error.type === "http" && "messageKeysByStatus" in error;
}

// The HTTP status of a failed request: an AppError from rustApiFetch/fetchJson, or a Better Auth
// BetterFetchError (thrown with `fetchOptions: { throw: true }`). Undefined for anything else.
export function getErrorStatus(error: unknown): number | undefined {
    if (isAppError(error)) return error.type === "http" ? error.status : undefined;

    // Checked inline, not in a named const: TypeScript only narrows `error.status` to a number this way.
    if (
        typeof error === "object" &&
        error !== null &&
        "status" in error &&
        typeof error.status === "number"
    ) {
        return error.status;
    }

    return undefined;
}

// Which message to show for any error a query or mutation threw. Returns a translation key:
// `t(getErrorMessageKey(mutation.error))`. Never shows the raw error text, which is English and meant for developers.
// A feature's own message for the status, attached by its mutationFn (throwAppError), wins over the general one.
export function getErrorMessageKey(error: unknown): ParseKeys {
    const status = getErrorStatus(error);

    // fetch throws a TypeError ("Network request failed") when there's no connection; Better Auth lets it through.
    const isNetworkError =
        (isAppError(error) && error.type === "network") || error instanceof TypeError;

    if (isNetworkError) return "ErrorMessages.AppErrors.NETWORK";

    const featureMessageKey = hasMessageKeysByStatus(error)
        ? error.messageKeysByStatus[error.status]
        : undefined;
    if (featureMessageKey) return featureMessageKey;

    if (status === 429) return "ErrorMessages.AppErrors.RATE_LIMITED";
    if (status === 401) return "ErrorMessages.AppErrors.SESSION_EXPIRED";
    if (status === 404) return "ErrorMessages.AppErrors.NOT_FOUND";
    // The same for the owner and everyone else: it doesn't say that it's about money.
    if (status === 423) return "ErrorMessages.Organizations.ORGANIZATION_LOCKED";

    return "ErrorMessages.AppErrors.UNEXPECTED";
}
