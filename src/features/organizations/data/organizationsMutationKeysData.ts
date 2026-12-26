// Mutation keys, only for requests that must wait for each other from different components: they pass the same
// `mutationKey` to useAppMutation, and `useIsMutating({ mutationKey })` tells each one when any of them runs.
export const organizationsMutationKeys = {
    // Accepting or declining one join request.
    answerOrganizationJoinRequest: (joinRequestId: string) =>
        ["organizations", "answer-join-request", joinRequestId] as const,
};
