/** Loads what was assigned before a page that shows it. Use after "trainee". */
export default defineNuxtRouteMiddleware(async () => {
  const toSignIn = useSignInRedirect();
  const courses = useCourseStore();
  await Promise.all([useAssessmentStore().load(), courses.load()]);
  return toSignIn();
});
