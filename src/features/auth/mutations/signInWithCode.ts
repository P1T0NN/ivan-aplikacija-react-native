// LIBRARIES
import { ResultAsync } from "neverthrow";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { httpError, networkError } from "@/lib/neverthrow/appError";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// SCHEMAS
import { signInWithCodeSchema } from "@/features/auth/schemas/signInWithCodeSchema";

// UTILS
import { getErrorStatus } from "@/features/errors/utils/getErrorMessageKey";
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { SignInWithCodeOutputSchema } from "@/features/auth/schemas/signInWithCodeSchema";

// Better Auth throws its own error (with a status) or, without a connection, a TypeError. As an AppError, a wrong
// code gets its own message through throwAppError, like a Rust error does.
function toAppError(error: unknown) {
    const status = getErrorStatus(error);

    return status === undefined ? networkError(error) : httpError(status, error);
}

/**
 * Signs in with the emailed code. A new email gets an account, with the sign-up form's name. There's no navigation on
 * success: once the session exists, the root layout's guard swaps the screen for the app.
 * Better Auth answers 400 if the code is wrong or expired, 403 after too many wrong codes (a new code is needed).
 */
export const signInWithCode = appMutationOptions({
    mutationFn: ({ email, code, name }: SignInWithCodeOutputSchema) =>
        ResultAsync.fromPromise(
            authClient.signIn.emailOtp({ email, otp: code, name, fetchOptions: { throw: true } }),
            toAppError,
        ).match(
            () => undefined,
            throwAppError({
                400: "ErrorMessages.Auth.SIGN_IN_CODE_INVALID",
                403: "ErrorMessages.Auth.SIGN_IN_CODE_TOO_MANY_ATTEMPTS",
            }),
        ),
    schema: signInWithCodeSchema,
});
