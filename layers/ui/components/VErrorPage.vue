<template>
  <div class="relative flex min-h-screen flex-col overflow-hidden">
    <!-- The grid and glows of the sign-in screen, in the colours of the current theme. -->
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute -start-40 -top-40 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(118,103,247,0.28),transparent_68%)]" />
      <div class="absolute -bottom-48 -end-32 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(66,214,232,0.2),transparent_68%)]" />
      <div
        class="absolute inset-0 bg-[linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] bg-[size:44px_44px] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
    </div>

    <header class="relative flex items-center justify-between gap-2 p-4 sm:p-6">
      <div class="flex items-center gap-2">
        <img src="/svg/skillmetry-mark-animated.svg" alt="" class="size-8" />
        <span class="text-sm font-bold">{{ t("app.name") }}</span>
      </div>
      <div class="flex gap-2">
        <VToggleLocale />
        <VToggleTheme />
      </div>
    </header>

    <main class="sm-stagger relative m-auto grid w-full max-w-lg justify-items-center px-4 pb-20 text-center">
      <!-- The status code, with the reason's icon riding the ring around it. -->
      <div class="relative grid size-64 place-items-center sm:size-80" aria-hidden="true">
        <div class="absolute inset-0 rounded-full border border-dashed border-border-strong motion-safe:animate-[spin_40s_linear_infinite]">
          <span class="absolute start-1/2 top-0 size-3 -translate-y-1/2 rounded-full bg-[#42D6E8]" />
          <span class="absolute bottom-10 end-5 size-2 rounded-full bg-[#7667F7]" />
        </div>
        <div class="absolute inset-8 rounded-full border border-border bg-sidebar/60 backdrop-blur" />
        <p
          class="sm-num relative bg-linear-to-br from-[#7667F7] to-[#42D6E8] bg-clip-text text-7xl leading-none font-bold text-transparent sm:text-8xl"
          dir="ltr"
        >
          {{ status ?? "!" }}
        </p>
        <span class="badge absolute bottom-3 grid size-16 place-items-center rounded-2xl bg-linear-to-br from-[#7667F7] to-[#42D6E8] text-white shadow-2xl">
          <Icon :name="icons[kind]" class="size-8" />
        </span>
      </div>

      <h1 class="mt-8 text-2xl font-bold sm:text-3xl">
        <span class="sr-only">{{ status }} </span>{{ t(`errorPage.${kind}.title`) }}
      </h1>
      <p class="mt-3 max-w-md text-sm leading-relaxed text-content-secondary">{{ t(`errorPage.${kind}.message`) }}</p>
      <p class="mt-4 max-w-full truncate rounded-full border border-border bg-sidebar px-4 py-1.5 font-mono text-xs text-content-muted" dir="ltr">
        {{ route.fullPath }}
      </p>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <slot />
      </div>
    </main>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const route = useRoute();

const props = defineProps<{ status?: number }>();

const kind = computed(() => errorKind(props.status));

const icons = {
  unauthenticated: "material-symbols:lock-outline",
  forbidden: "material-symbols:block",
  notFound: "material-symbols:search-off",
  failed: "material-symbols:error-outline",
};
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .badge {
    animation: float 4s ease-in-out infinite;
  }
}
@keyframes float {
  50% {
    transform: translateY(-0.5rem);
  }
}
</style>
