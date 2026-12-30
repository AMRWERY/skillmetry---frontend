// Forwards the app's own /api/v1 to the backend, so session cookies stay same-origin.
export default defineEventHandler((event) =>
  proxyRequest(event, `${useRuntimeConfig(event).apiUpstream}${event.path}`, {
    // The API rate limits by visitor, not by this server.
    headers: { "x-forwarded-for": getRequestIP(event) ?? "" },
  }),
);
