// Fictional sample data: 48 trainees matching the dashboard totals. Replace with reports.api.ts once the backend endpoint exists.
import type { ReportTrainee } from "@skillmetry/core/types/admin";

const people = [
  ["TRN-2041", "Nadia Mansour"],
  ["TRN-2038", "Tariq Al-Harbi"],
  ["TRN-2035", "Claire Moreau"],
  ["TRN-2031", "Lina Haddad"],
  ["TRN-2029", "Omar Al-Zahrani"],
];
const firstNames = ["Rami", "Sara", "Hassan", "Maya", "Karim", "Dina", "Adam"];
const lastNames = ["Khoury", "Nasser", "Saleh", "Farouk", "Aziz", "Rahman"];
const evaluators = ["Amr Mohamed", "Karim Haddad"];

export const reportTrainees: ReportTrainee[] = Array.from({ length: 48 }, (_, index) => {
  // Rows 5..10 are the six not yet assessed.
  const assessed = index < 5 || index > 10;
  const [id, name] = people[index] ?? [
    `TRN-${1950 + index}`,
    `${firstNames[index % firstNames.length]} ${lastNames[index % lastNames.length]}`,
  ];
  const score = (seed: number) => (assessed ? 35 + ((index * seed) % 61) : null);
  return {
    id: id!,
    name: name!,
    cohort: index % 3 === 2 ? "Q4-B" : "Q4-A",
    evaluator: assessed ? evaluators[index % 2]! : null,
    stage: assessed ? 1 + (index % 4) : null,
    skills: {
      composition: score(17),
      pinia: score(23),
      typescript: score(29),
      nuxtSsr: index % 7 === 0 ? null : score(31),
    },
    roadmapProgress: assessed ? (index * 13) % 101 : null,
    assessment: !assessed ? "notStarted" : index % 5 === 0 ? "inProgress" : "completed",
    // 14 reviews: one for each of rows 11..24.
    pendingReviews: index > 10 && index < 25 ? 1 : 0,
    activeOn: new Date(Date.UTC(2026, 11, 28 - (index % 40))).toISOString().slice(0, 10),
  };
});
