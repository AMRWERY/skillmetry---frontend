/** Loads a page's data in the browser: the page opens at once and shows its skeleton until this answers. */
export function useLoad(work: () => unknown) {
  const pending = ref(true);
  onMounted(async () => {
    try {
      await work();
    } finally {
      pending.value = false;
    }
  });
  return pending;
}
