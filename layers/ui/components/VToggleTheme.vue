<template>
  <button
    type="button"
    class="sm-btn sm-btn-secondary min-w-9 px-2"
    :aria-label="t('shell.switchTheme')"
    @click="ui.toggleTheme"
  >
    <Icon
      :name="
        ui.theme === 'dark'
          ? 'material-symbols:light-mode-outline'
          : 'material-symbols:dark-mode-outline'
      "
      class="size-5"
    />
  </button>
</template>

<script lang="ts" setup>
const { t } = useI18n();

const ui = useUiStore();
</script>