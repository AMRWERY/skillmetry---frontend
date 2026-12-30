<template>
  <footer class="border-t border-border bg-sidebar">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6"
    >
      <div>
        <site-logo />
        <p class="mt-2 text-xs text-content-secondary">
          {{ t("app.tagline") }}
        </p>
      </div>
      <p class="max-w-sm text-xs text-content-muted">
        {{ t("site.footerNote") }}
      </p>
    </div>
  </footer>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>