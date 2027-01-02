/**
 * Loads a page's data in the browser: the page opens at once and shows its skeleton until this answers.
 * `reload` asks again, showing the skeleton again for as long as that takes.
 */
export function useLoad(work: () => unknown) {
  const pending = ref(true);
  const during = async (task: () => unknown) => {
    pending.value = true;
    try {
      await task();
    } finally {
      pending.value = false;
    }
  };
  onMounted(() => during(work));
  const reload = () => during(() => atLeast(Promise.resolve(work())));
  return { pending, reload };
}
