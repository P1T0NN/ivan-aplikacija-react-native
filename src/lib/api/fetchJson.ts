import { errAsync, ResultAsync } from "neverthrow";

import { httpError, networkError, parseError } from "@/lib/neverthrow/appError";

// TYPES
import type { AppError } from "@/lib/neverthrow/appError";

/**
 * `fetch` that never throws: returns the parsed JSON body, or an `AppError` saying what went wrong.
 *
 * `url` must be absolute: on iOS/Android there is no current site to resolve "/api/..." against.
 *
 *   const result = await fetchJson<Weather>("https://api.example.com/weather");
 *   if (result.isErr()) return showError(result.error);
 *   console.log(result.value.temperature);
 */
export function fetchJson<T>(url: string, init?: RequestInit): ResultAsync<T, AppError> {
    return ResultAsync.fromPromise(fetch(url, init), networkError).andThen((response) => {
        if (!response.ok) {
            // A failed response may not be JSON (e.g. a proxy's HTML page): keep the status either way.
            return ResultAsync.fromSafePromise(readErrorBody(response)).andThen((body) =>
                errAsync(httpError(response.status, body)),
            );
        }

        return ResultAsync.fromPromise(readJson(response), parseError).map((data) => data as T);
    });
}

// An empty body (e.g. 204 No Content) is `null`, not a parse failure.
// A non-JSON body (e.g. Rust handlers returning a plain `&'static str` result code) is returned as text.
async function readJson(response: Response): Promise<unknown> {
    const text = await response.text();

    if (text === "") {
        return null;
    }

    const isJson = response.headers.get("Content-Type")?.includes("json") ?? false;

    return isJson ? JSON.parse(text) : text;
}

// The error body as JSON when possible, else its raw text, else `null`. Never rejects.
async function readErrorBody(response: Response): Promise<unknown> {
    const text = await response.text().catch(() => "");

    try {
        return text === "" ? null : JSON.parse(text);
    } catch {
        return text;
    }
}
