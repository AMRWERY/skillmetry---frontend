<template>
  <button
    type="button"
    class="sm-btn sm-btn-secondary min-w-9 px-2"
    :aria-label="t('shell.switchLanguage')"
    @click="switchLanguage"
  >
    <Icon name="material-symbols:translate" class="size-4" />
    <span class="uppercase">{{ locale }}</span>
  </button>
</template>

<script lang="ts" setup>
const { t, locale, setLocale } = useI18n();
const ui = useUiStore();

const switchLanguage = async () => {
  const next = locale.value === "en" ? "ar" : "en";
  ui.switchingLocale = true;
  await withViewTransition(async () => {
    await setLocale(next);
    // Same as the theme: apply direction now so the captured page is already mirrored.
    document.documentElement.lang = locale.value;
    document.documentElement.dir = locale.value === "ar" ? "rtl" : "ltr";
  }, "locale");
  ui.switchingLocale = false;
};
</script>