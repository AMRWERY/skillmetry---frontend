/** `busy` is the key of the action in progress, or "". Start actions with `run(key, work)`. */
export function useBusy() {
  const busy = ref("");
  const run = singleFlight((key) => (busy.value = key));
  return { busy, run };
}
