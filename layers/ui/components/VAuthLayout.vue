<template>
  <div class="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
    <VAuthShowcase class="hidden lg:flex" />

    <div class="relative flex min-w-0 flex-col overflow-hidden">
      <div
        class="pointer-events-none absolute -top-40 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(118,103,247,0.2),transparent_68%)]"
        aria-hidden="true"
      />
      <header
        class="relative flex items-center justify-between gap-2 p-4 sm:p-6"
      >
        <nuxt-link-locale to="/" class="flex items-center gap-2 lg:invisible">
          <img src="/svg/skillmetry-mark-animated.svg" alt="" class="size-8" />
          <span class="text-sm font-bold">{{ t("app.name") }}</span>
        </nuxt-link-locale>
        <div class="flex gap-2">
          <VToggleLocale />

          <VToggleTheme />
        </div>
      </header>

      <main
        class="motion-page-enter relative m-auto w-full max-w-md px-4 pb-16 pt-6 sm:px-6"
      >
        <slot />
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>