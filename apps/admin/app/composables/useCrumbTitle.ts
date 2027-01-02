/** The name at the end of the breadcrumb, for pages that learn it after they open. */
export const useCrumbState = () => useState("crumbTitle", () => ({ path: "", title: "" }));

export function useCrumbTitle() {
  const crumb = useCrumbState();
  const route = useRoute();
  const path = route.path;
  return (title: string | undefined) => (crumb.value = { path, title: title ?? "" });
}
