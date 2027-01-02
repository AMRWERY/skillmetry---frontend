/**
 * Saves edited items after a pause, one request at a time. An item stays marked as unsaved
 * until the server has accepted exactly what is on screen, so a failed save is sent again.
 */
export const createAutosave = <T>(
  read: (id: string) => T | undefined,
  save: (id: string, value: T) => Promise<boolean>,
  delay: number,
) => {
  const dirty = new Set<string>();
  const timers = new Map<string, ReturnType<typeof setTimeout>>();
  const changed = new Map<string, number>();
  let revision = 0;
  let queue: Promise<unknown> = Promise.resolve();

  const push = (id: string) => {
    clearTimeout(timers.get(id));
    queue = queue.then(async () => {
      const value = read(id);
      if (!dirty.has(id) || value === undefined) return;
      const sent = JSON.stringify(value);
      const saved = await save(id, JSON.parse(sent) as T).catch(() => false);
      if (saved && JSON.stringify(read(id)) === sent) dirty.delete(id);
    });
    return queue;
  };

  return {
    touch(id: string) {
      dirty.add(id);
      changed.set(id, ++revision);
      clearTimeout(timers.get(id));
      timers.set(id, setTimeout(() => void push(id), delay));
    },
    flush() {
      for (const id of dirty) void push(id);
      return queue;
    },
    discard(id: string) {
      clearTimeout(timers.get(id));
      dirty.delete(id);
    },
    has: (id: string) => dirty.has(id),
    any: () => dirty.size > 0,
    /** Take before loading; `changedSince` then tells which items the answer may be too old for. */
    mark: () => revision,
    changedSince: (id: string, mark: number) => (changed.get(id) ?? 0) > mark,
  };
};
