import type { Retest, RetestTrigger } from "@skillmetry/core/types/learning";
import { retests as retestMock } from "~/mocks/course.mock";

export const useRetestStore = defineStore("retest", () => {
  const retests = ref<Retest[]>(structuredClone(retestMock));

  const pending = (traineeId: string, testId: string) =>
    retests.value.find(
      (item) => item.traineeId === traineeId && item.testId === testId && !item.publishedOn,
    );

  const stateOf = (retest: Retest) => {
    const submitted = useReviewStore()
      .byTrainee(retest.traineeId)
      .find((item) => item.testId === retest.testId && item.attempt > 1 && item.state === "needsReview");
    return retestState(
      { ...retest, submittedOn: submitted?.submittedOn },
      useCourseStore().assignments,
      todayIso(),
    );
  };

  const progressOf = (retest: Retest) =>
    retestProgress(retest, useCourseStore().assignments);

  const isValid = (trigger: RetestTrigger) =>
    trigger.type === "date"
      ? isTodayOrLater(trigger.opensOn, todayIso())
      : trigger.assignmentIds.length > 0;

  const schedule = (traineeId: string, testId: string, trigger: RetestTrigger) => {
    if (pending(traineeId, testId) || !isValid(trigger)) return false;
    retests.value.push({ id: `rt-${Date.now()}`, traineeId, testId, trigger });
    return true;
  };

  const reschedule = (id: string, trigger: RetestTrigger) => {
    const retest = retests.value.find((item) => item.id === id && !item.publishedOn);
    if (!retest || !isValid(trigger)) return false;
    retest.trigger = trigger;
    return true;
  };

  const cancel = (id: string) => {
    retests.value = retests.value.filter((item) => item.id !== id || item.publishedOn);
  };

  const complete = (traineeId: string, testId: string) => {
    const retest = pending(traineeId, testId);
    if (retest) retest.publishedOn = todayIso();
  };

  return { retests, pending, stateOf, progressOf, schedule, reschedule, cancel, complete };
});
