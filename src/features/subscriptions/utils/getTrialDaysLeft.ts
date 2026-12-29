// UTILS
import { getDaysUntil } from "@/utils/getDaysUntil";

// TYPES
import type { LocksAtReason } from "@/features/subscriptions/types/subscriptionsTypes";

// Days left of the owner's free trial, null if the organization will lock for another reason (or won't lock).
// `now` is passed in (the query's dataUpdatedAt), like in getDaysUntil.
export function getTrialDaysLeft(locksAt: string | null, locksAtReason: LocksAtReason | null, now: number) {
    return locksAt !== null && locksAtReason === "trial" ? getDaysUntil(locksAt, now) : null;
}
