import { retests } from "~/mocks/portal.mock";

export const useRetestStore = defineStore("retest", () => {
  const attempts = useAttemptStore();
  const tasks = useTaskStore();
  const courses = useCourseStore();

  const retestKey = (testId: string) => `${testId}:retest`;

  const rows = computed(() =>
    retests.map((item) => {
      const key = retestKey(item.testId);
      const sentAt = attempts.get(key)?.submittedAt;
      const retest = {
        ...item,
        started: !!attempts.get(key),
        submittedOn: sentAt
          ? new Date(sentAt).toISOString().slice(0, 10)
          : tasks.get(key)?.submittedOn,
      };
      return {
        ...retest,
        state: retestState(retest, courses.current, todayIso()),
        progress: retestProgress(retest, courses.current),
      };
    }),
  );

  const find = (testId: string) =>
    rows.value.find((item) => item.testId === testId && item.state !== "published");

  /** Where this try of a test is saved: a re-test never overwrites the first attempt. */
  const keyFor = (testId: string) => {
    const retest = find(testId);
    return retest && retest.state !== "scheduled" ? retestKey(testId) : testId;
  };

  return { rows, find, keyFor };
});
