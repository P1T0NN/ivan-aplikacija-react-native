// The longest period of sales that can be asked for, the first and last day included. The same as Rust's
// MAX_SALES_PERIOD_IN_DAYS, which refuses a longer one.
export const MAX_SALES_PERIOD_IN_DAYS = 366;

// How many custom fields an organization can have. The same as Rust's MAX_SALE_FIELDS.
export const MAX_SALE_FIELDS = 10;

// The longest answer to a custom field, in characters. The same as Rust's MAX_SALE_FIELD_ANSWER_LENGTH.
export const MAX_SALE_FIELD_ANSWER_LENGTH = 100;
