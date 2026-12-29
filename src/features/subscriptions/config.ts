// After coming back from Stripe, the app asks Rust this often, and this many times, if the payment has arrived: about 20
// seconds. Stripe tells Rust by itself, usually within a few seconds.
export const PAYMENT_CHECK_INTERVAL_MS = 2000;
export const PAYMENT_CHECK_ATTEMPTS = 11;

// A free trial is shown calmly until this many days are left, then as a warning.
export const TRIAL_WARNING_IN_DAYS = 3;
