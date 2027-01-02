/** Runs one action at a time and says which, so a button can show a spinner and a second press is ignored. */
export function singleFlight(onChange: (key: string) => void) {
  let running = false;
  return async (key: string, work: () => unknown): Promise<void> => {
    if (running) return;
    running = true;
    onChange(key);
    try {
      await work();
    } finally {
      running = false;
      onChange("");
    }
  };
}
