// TYPES
import type { AppError } from "@/lib/neverthrow/appError";
import type {
    ErrorMessageKeysByStatus,
    HttpAppErrorWithMessageKeys,
} from "@/features/errors/types/errorsTypes";

/**
 * The error side of a mutationFn's or queryFn's `.match`: throws the AppError for TanStack Query, with the feature's own message
 * per status attached, so components never list them. Only HTTP errors get them; a lost connection stays "network".
 *
 *   return rustApiFetch<null>(path, { method: "DELETE" }).match(
 *       () => undefined,
 *       throwAppError({ 403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED" }),
 *   );
 *
 * Without keys (`throwAppError()`), every status keeps the general message.
 */
export function throwAppError(messageKeysByStatus?: ErrorMessageKeysByStatus) {
    return (error: AppError): never => {
        if (error.type === "http" && messageKeysByStatus) {
            const errorWithMessageKeys: HttpAppErrorWithMessageKeys = { ...error, messageKeysByStatus };
            throw errorWithMessageKeys;
        }

        throw error;
    };
}
