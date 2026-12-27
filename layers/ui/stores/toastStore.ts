export const useToastStore = defineStore("toast", () => {
  // useI18n() only works inside component setup, so a store takes t from the app instance.
  const { t } = useNuxtApp().$i18n;
  const message = ref("");
  let timer: ReturnType<typeof setTimeout> | undefined;

  const show = (text: string) => {
    message.value = text;
    clearTimeout(timer);
    timer = setTimeout(() => (message.value = ""), 2500);
  };
  const notBuilt = () => show(t("common.notBuilt"));

  return { message, show, notBuilt };
});
