// Names for the sample submissions on the review screens, until reviews come from the API.
import type { Trainee } from "~/types/candidates/trainee";

export const trainees: Pick<Trainee, "id" | "name" | "cohort">[] = [
  { id: "TRN-2041", name: "Nadia Mansour", cohort: "Q4-A" },
  { id: "TRN-2038", name: "Tariq Al-Harbi", cohort: "Q4-A" },
  { id: "TRN-2035", name: "Claire Moreau", cohort: "Q4-B" },
  { id: "TRN-2044", name: "Youssef Benali", cohort: "Q4-B" },
  { id: "TRN-2031", name: "Lina Haddad", cohort: "Q4-A" },
];
