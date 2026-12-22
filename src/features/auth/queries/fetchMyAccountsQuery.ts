// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";

/**
 * The accounts connected to the signed-in user (Google). Signing in with an emailed code has no account row, so it
 * never appears here. Pass as `queryFn`: it throws on failure.
 */
export function fetchMyAccountsQuery() {
    return authClient.listAccounts({ fetchOptions: { throw: true } });
}
