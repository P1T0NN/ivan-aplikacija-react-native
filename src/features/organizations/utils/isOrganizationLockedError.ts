// UTILS
import { getErrorStatus } from "@/features/errors/utils/getErrorMessageKey";

const LOCKED_STATUS = 423;

// Rust's "organization_locked": the organization isn't paid for, so nobody can use it. Any request about an organization
// can fail with it, because it can lock while somebody has it open. Rust uses status 423 for nothing else.
export function isOrganizationLockedError(error: unknown) {
    return getErrorStatus(error) === LOCKED_STATUS;
}
