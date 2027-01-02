/** The short number shown for a candidate; the full account id stays in URLs. */
export const candidateCode = (id: string) => `TRN-${id.slice(0, 6).toUpperCase()}`;
