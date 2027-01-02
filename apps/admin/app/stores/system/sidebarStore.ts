/** Kept in a cookie so the server renders the sidebar at the right width. */
export const useSidebarStore = defineStore("sidebar", () => {
  const collapsed = useCookie<boolean>("skillmetry_sidebar_collapsed", {
    default: () => false,
  });
  const toggle = () => {
    collapsed.value = !collapsed.value;
  };
  return { collapsed, toggle };
});