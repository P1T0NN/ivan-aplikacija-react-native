// One device the signed-in user is signed in on. Never holds the session's token: whoever has it is signed in.
export type UserSession = {
    id: string;
    // The raw user agent; UserSessionItem shows it as "Chrome on Windows" or "iPhone app".
    userAgent: string | null;
    ipAddress: string | null;
    // ISO string: last activity.
    updatedAt: string;
};
