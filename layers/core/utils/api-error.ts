import type { ApiFailure } from "../types/auth.ts";

/** Reads the API's error body from a failed $fetch. No body means the API was never reached. */
export function apiFailure(error: unknown): ApiFailure {
  const data = (error as { data?: Partial<ApiFailure> } | undefined)?.data;
  if (!data?.code) return { code: "UNREACHABLE" };
  return { code: data.code, fieldErrors: data.fieldErrors };
}

/** The translation key that explains a failed sign-in or account request. */
export function authErrorKey(code: string): string {
  const keys: Record<string, string> = {
    INVALID_CREDENTIALS: "auth.signIn.refused",
    EMAIL_TAKEN: "auth.emailTaken",
    RATE_LIMITED: "auth.rateLimited",
    UNREACHABLE: "auth.unreachable",
  };
  return keys[code] ?? "auth.genericError";
}

/** The translation key that explains why a new password was refused. */
export function newPasswordErrorKey({ code, fieldErrors }: ApiFailure): string {
  if (code === "PASSWORD_UNCHANGED") return "auth.change.same";
  // The browser checks everything else except the size in bytes.
  return fieldErrors?.password ? "auth.passwordTooLong" : authErrorKey(code);
}
