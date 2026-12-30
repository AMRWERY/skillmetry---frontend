<template>
  <div class="flex min-h-dvh flex-col bg-canvas text-content">
    <a
      href="#content"
      class="sm-btn sm-btn-primary sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50"
    >
      {{ t("site.skip") }}
    </a>
    <site-header />
    <main id="content" class="motion-page-enter flex-1">
      <slot />
    </main>
    <site-footer />
    <VToast />
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>