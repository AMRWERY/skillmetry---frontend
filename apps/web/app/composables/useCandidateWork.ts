/** Loads what was assigned, and shows sign-in if the session has ended. True until it answers. */
export function useCandidateWork(also?: () => unknown) {
  const toSignIn = useSignInRedirect();
  const assessments = useAssessmentStore();
  const courses = useCourseStore();
  const { pending } = useLoad(async () => {
    await Promise.all([assessments.load(), courses.load(), also?.()]);
    await toSignIn();
  });
  return pending;
}
