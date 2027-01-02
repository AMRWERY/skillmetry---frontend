import type { H3Event } from "h3";

/**
 * Sends this request on to a path of the backend: method, query string, body and cookies.
 * The answer, its cookies and its errors come back unchanged.
 */
export const forward = (event: H3Event, path: string) =>
  proxyRequest(event, `${useRuntimeConfig(event).apiUpstream}/api/v1${path}${getRequestURL(event).search}`, {
    // The API rate limits by visitor, not by this server.
    headers: { "x-forwarded-for": getRequestIP(event) ?? "" },
  });

/** A path segment from the URL, made safe to put into an API path (no slashes, no ".."). */
export const segment = (event: H3Event, name: string): string => {
  const value = getRouterParam(event, name) ?? "";
  if (!value || value === "." || value === ".." || /[\\/]/.test(value)) {
    throw createError({ statusCode: 400, message: "Bad request" });
  }
  return encodeURIComponent(value);
};
