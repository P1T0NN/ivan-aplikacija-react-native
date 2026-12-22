// Every query key about the signed-in user's own sign-in, nested under auth().
export const authQueryKeys = {
    auth: () => ["auth"] as const,

    // Their connected Google account (fetchMyAccountsQuery).
    myAccounts: () => [...authQueryKeys.auth(), "my-accounts"] as const,

    // Every device they're signed in on (fetchMySessionsQuery).
    mySessions: () => [...authQueryKeys.auth(), "my-sessions"] as const,
};
