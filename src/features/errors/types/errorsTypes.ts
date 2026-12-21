// TYPES
import type { ParseKeys } from "i18next";
import type { AppError } from "@/lib/neverthrow/appError";

// A feature's own message for a status, where the general one would mislead: for joining an organization,
// 404 means "no organization has this code", not "this doesn't exist anymore".
export type ErrorMessageKeysByStatus = Partial<Record<number, ParseKeys>>;

// A failed request's AppError with those messages attached by its mutationFn (throwAppError).
// getErrorMessageKey shows the one for its status instead of the general message.
export type HttpAppErrorWithMessageKeys = Extract<AppError, { type: "http" }> & {
    messageKeysByStatus: ErrorMessageKeysByStatus;
};
