import { PUBLIC_API_URL } from "@/lib/api";

export class ApiError extends Error {
  constructor(public status: number, public code: string) {
    super(code);
  }
}

/** Admin API call: sends the session cookie and the CSRF header the API requires. */
export async function api<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const res = await fetch(`${PUBLIC_API_URL}${path}`, {
    method: init.method ?? "GET",
    credentials: "include",
    headers: { "Content-Type": "application/json", "X-IGCC-Admin": "1" },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, (data as { error?: string }).error ?? "error");
  return data as T;
}

export const messages: Record<string, string> = {
  invalid_credentials: "Email, password or code is not correct.",
  code_required: "Enter the 6-digit code from your authenticator app.",
  locked: "Too many attempts. This account is locked for 15 minutes.",
  invalid_code: "That code is not correct. Try the newest code.",
  session_expired: "Your session has ended. Please sign in again.",
  forbidden: "Your role cannot do this.",
  already_exists: "That already exists.",
  invalid: "Please check the fields and try again.",
};
export const say = (e: unknown) => (e instanceof ApiError ? messages[e.code] ?? `Something went wrong (${e.code}).` : "Could not reach the server.");
