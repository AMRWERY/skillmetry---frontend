import type {
  AssessmentProgress,
  ReportFilters,
  ReportSummary,
  ReportTrainee,
  RoadmapBucket,
} from "../types/admin.ts";
import type { SkillId } from "../types/learning.ts";

export function filterReport(rows: ReportTrainee[], filters: ReportFilters): ReportTrainee[] {
  const { from, to, cohort, evaluator, stage } = filters;
  return rows.filter(
    (row) =>
      (!from || row.activeOn >= from) &&
      (!to || row.activeOn <= to) &&
      (cohort === "all" || row.cohort === cohort) &&
      (evaluator === "all" || row.evaluator === evaluator) &&
      (stage === "all" || String(row.stage) === stage),
  );
}

export function roadmapBucket(progress: number | null): RoadmapBucket {
  if (!progress) return "notStarted";
  if (progress >= 100) return "done";
  return progress < 50 ? "under50" : "over50";
}

export function summarise(rows: ReportTrainee[], skills: SkillId[]): ReportSummary {
  const count = (match: (row: ReportTrainee) => boolean) => rows.filter(match).length;
  const buckets: RoadmapBucket[] = ["notStarted", "under50", "over50", "done"];
  const states: AssessmentProgress[] = ["notStarted", "inProgress", "completed"];
  const stages = [...new Set(rows.flatMap((row) => row.stage ?? []))].sort((a, b) => a - b);

  return {
    pipeline: {
      notAssessed: count((row) => row.stage === null),
      inProgress: count((row) => row.stage !== null && row.assessment !== "completed"),
      assessed: count((row) => row.stage !== null && row.assessment === "completed"),
    },
    pendingReviews: rows.reduce((sum, row) => sum + row.pendingReviews, 0),
    gaps: skills.map((skill) => ({
      skill,
      below: count((row) => row.skills[skill] !== null && row.skills[skill]! < 60),
      notAssessed: count((row) => row.skills[skill] === null),
    })),
    stages: stages.map((stage) => ({ stage, count: count((row) => row.stage === stage) })),
    roadmap: buckets.map((bucket) => ({
      bucket,
      count: count((row) => roadmapBucket(row.roadmapProgress) === bucket),
    })),
    assessments: states.map((state) => ({ state, count: count((row) => row.assessment === state) })),
  };
}
