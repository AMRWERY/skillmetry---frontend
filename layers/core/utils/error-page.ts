export type ErrorKind = "unauthenticated" | "forbidden" | "notFound" | "failed";

/** Which explanation the error page gives for a status code. */
export function errorKind(status: number | undefined): ErrorKind {
  if (status === 401) return "unauthenticated";
  if (status === 403) return "forbidden";
  return status === 404 ? "notFound" : "failed";
}
