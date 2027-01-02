/** How long a loading spinner stays on screen, even when the request answers sooner. */
export const SPINNER_MS = 2500;

/** `work`'s outcome, but no sooner than `ms` from now. */
export async function atLeast<T>(work: Promise<T>, ms = SPINNER_MS): Promise<T> {
  const wait = new Promise((resolve) => setTimeout(resolve, ms));
  try {
    return await work;
  } finally {
    await wait;
  }
}
