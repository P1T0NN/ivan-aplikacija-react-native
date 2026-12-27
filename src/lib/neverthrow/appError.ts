/**
 * Every expected failure in the app is one of these plain objects, told apart by `type`.
 * Return them inside a neverthrow `Err` instead of throwing, so the compiler makes callers handle them:
 *
 *   function findUser(id: string): Result<User, AppError> { ... return err(networkError(cause)); }
 *
 * Add a new member to the union when a new kind of failure needs different handling.
 */
export type AppError =
    | { type: "network"; message: string; cause: unknown }
    | { type: "http"; message: string; status: number; body: unknown }
    | { type: "parse"; message: string; cause: unknown };

export const networkError = (cause: unknown): AppError => ({
    type: "network",
    message: "Could not reach the server",
    cause,
});

export const httpError = (status: number, body: unknown): AppError => ({
    type: "http",
    message: `Request failed with status ${status}`,
    status,
    body,
});

export const parseError = (cause: unknown): AppError => ({
    type: "parse",
    message: "Could not read the server response",
    cause,
});
