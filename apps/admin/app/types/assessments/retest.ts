import type { RetestState, RetestTrigger } from "@skillmetry/core/types/learning";

export interface ScheduledRetest {
  id: string;
  assignmentId: string;
  trigger: RetestTrigger;
  state: RetestState;
  progress: { done: number; total: number };
}
