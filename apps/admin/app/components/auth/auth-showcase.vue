<template>
  <!-- A brand panel, so it keeps the same dark colours in both themes. -->
  <aside
    class="relative flex-col justify-between gap-10 overflow-hidden bg-[#0d1024] p-10 text-white xl:p-14"
  >
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute -start-32 -top-32 size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(118,103,247,0.55),transparent_68%)]" />
      <div class="absolute -bottom-40 -end-24 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(66,214,232,0.3),transparent_68%)]" />
      <div
        class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
    </div>

    <div class="relative flex items-center gap-3">
      <img src="/svg/skillmetry-mark-animated.svg" alt="" class="size-11" />
      <div>
        <p class="text-lg font-bold leading-tight">{{ t("app.name") }}</p>
        <p class="text-xs font-semibold text-white/60">{{ t("app.tagline") }}</p>
      </div>
    </div>

    <div class="relative max-w-lg">
      <p class="text-3xl font-bold leading-snug xl:text-4xl">{{ t("auth.showcase.headline") }}</p>
      <ul class="mt-6 space-y-3">
        <li v-for="feature in features" :key="feature.key" class="flex items-center gap-3 text-sm text-white/80">
          <span class="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5">
            <Icon :name="feature.icon" class="size-4 text-[#42D6E8]" />
          </span>
          {{ t(`auth.showcase.${feature.key}`) }}
        </li>
      </ul>
    </div>

    <div class="relative max-w-lg rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <p class="text-xs font-semibold text-white/60">{{ t("auth.showcase.snapshot") }}</p>
      <ul class="mt-3 space-y-3">
        <li v-for="skill in snapshot" :key="skill.id">
          <p class="mb-1.5 flex justify-between gap-3 text-xs font-semibold">
            <bdi>{{ skillNames[skill.id] }}</bdi>
            <span class="sm-num">{{ skill.score }}%</span>
          </p>
          <div class="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div class="motion-progress h-full rounded-full bg-linear-to-r from-[#7667F7] to-[#42D6E8] rtl:bg-linear-to-l" :style="{ width: `${skill.score}%` }" />
          </div>
        </li>
      </ul>
    </div>
  </aside>
</template>

<script lang="ts" setup>
const { t } = useI18n();

const features = [
  { key: "measure", icon: "material-symbols:fact-check-outline" },
  { key: "map", icon: "material-symbols:route-outline" },
  { key: "grow", icon: "material-symbols:bar-chart" },
];

// Illustrative numbers, not a real trainee.
const snapshot = [
  { id: "composition", score: 86 },
  { id: "pinia", score: 72 },
  { id: "nuxtSsr", score: 58 },
] as const;
</script>
