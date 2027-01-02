<template>
  <div>
    <section class="relative isolate overflow-hidden">
      <!-- Faded towards the text side, so the headline stays readable in both themes and directions. -->
      <div class="absolute inset-0 -z-10" aria-hidden="true">
        <img src="/img/hero-students.jpg" alt="" class="size-full object-cover opacity-45 rtl:-scale-x-100" />
        <div class="absolute inset-0 bg-linear-to-r from-canvas via-canvas/80 to-canvas/30 rtl:bg-linear-to-l" />
        <div class="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-canvas to-transparent" />
      </div>
      <div
        class="pointer-events-none absolute -top-40 start-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl rtl:translate-x-1/2"
        aria-hidden="true"
      />
      <div
        class="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24"
      >
        <div class="sm-stagger">
          <p class="text-xs font-bold tracking-wide text-primary uppercase">
            {{ t("landing.eyebrow") }}
          </p>
          <h1 class="mt-3 text-4xl leading-tight font-bold sm:text-5xl">
            {{ t("landing.headline") }}
            <span
              class="bg-linear-to-r from-[#7667F7] to-[#42D6E8] bg-clip-text text-transparent rtl:bg-linear-to-l"
            >
              {{ t("landing.headlineAccent") }}
            </span>
          </h1>
          <p class="mt-4 max-w-xl text-base text-content-secondary">
            {{ t("landing.lead") }}
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <nuxt-link-locale
              :to="auth.signedIn ? '/home' : '/auth/register'"
              class="sm-btn sm-btn-primary motion-interactive min-h-11 px-5 text-sm"
            >
              {{ auth.signedIn ? t("landing.continue") : t("landing.start") }}
              <Icon
                name="material-symbols:arrow-forward"
                class="sm-arrow size-4 rtl:-scale-x-100"
              />
            </nuxt-link-locale>
            <nuxt-link-locale
              :to="{ path: '/', hash: '#how' }"
              class="sm-btn sm-btn-secondary min-h-11 px-5 text-sm"
            >
              {{ t("landing.seeHow") }}
            </nuxt-link-locale>
          </div>
          <p class="mt-3 text-xs text-content-muted">
            {{ t("landing.invite") }}
          </p>
        </div>

        <figure class="sm-card motion-slide-up p-5 shadow-2xl">
          <figcaption
            class="flex items-center justify-between gap-2 text-xs font-semibold text-content-secondary"
          >
            {{ t("landing.sampleTitle") }}
            <VBadge tone="info">{{ t("landing.sample") }}</VBadge>
          </figcaption>
          <ul class="mt-4 grid gap-4">
            <li v-for="row in sample" :key="row.skill">
              <div
                class="flex items-center justify-between gap-3 text-sm font-semibold"
              >
                <span dir="ltr">{{ row.skill }}</span>
                <span v-if="row.score !== null" class="sm-num"
                  >{{ row.score }}%</span
                >
                <span v-else class="text-xs text-content-muted">{{
                  t("common.notAssessed")
                }}</span>
              </div>
              <VProgress
                class="mt-2"
                :value="row.score ?? 0"
                :label="row.skill"
              />
            </li>
          </ul>
        </figure>
      </div>
    </section>

    <section id="how" class="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <reveal-on-scroll>
        <h2 class="text-2xl font-bold sm:text-3xl">
          {{ t("landing.howTitle") }}
        </h2>
        <ol class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="(step, index) in steps"
            :key="step.key"
            class="sm-card motion-interactive p-5"
          >
            <div class="flex items-center justify-between">
              <Icon :name="step.icon" class="size-6 text-primary" />
              <span class="sm-num text-2xl font-bold text-content-muted"
                >0{{ index + 1 }}</span
              >
            </div>
            <h3 class="mt-4 text-sm font-bold">
              {{ t(`landing.steps.${step.key}.title`) }}
            </h3>
            <p class="mt-2 text-xs leading-relaxed text-content-secondary">
              {{ t(`landing.steps.${step.key}.text`) }}
            </p>
          </li>
        </ol>
      </reveal-on-scroll>
    </section>

    <section
      id="measure"
      class="scroll-mt-20 border-y border-border bg-sidebar"
    >
      <reveal-on-scroll
        class="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2"
      >
        <div>
          <h2 class="text-2xl font-bold sm:text-3xl">
            {{ t("landing.measureTitle") }}
          </h2>
          <p class="mt-3 text-sm text-content-secondary">
            {{ t("landing.measureLead") }}
          </p>
          <ul class="mt-6 flex flex-wrap gap-2" dir="ltr">
            <li
              v-for="area in areas"
              :key="area"
              class="sm-card motion-interactive px-4 py-2 text-xs font-semibold"
            >
              {{ area }}
            </li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-bold">{{ t("landing.bandsTitle") }}</h3>
          <ul class="mt-3 grid gap-2">
            <li
              v-for="band in bands"
              :key="band.key"
              class="sm-card flex items-baseline gap-4 p-3"
            >
              <span
                class="sm-num w-16 shrink-0 text-xs font-bold text-primary"
                >{{ band.range }}</span
              >
              <span class="w-28 shrink-0 text-sm font-semibold">{{
                t(`bands.${band.key}`)
              }}</span>
              <span class="text-xs text-content-secondary">{{
                t(`landing.bandText.${band.key}`)
              }}</span>
            </li>
          </ul>
        </div>
      </reveal-on-scroll>
    </section>

    <section
      id="fairness"
      class="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <reveal-on-scroll>
        <h2 class="text-2xl font-bold sm:text-3xl">
          {{ t("landing.fairTitle") }}
        </h2>
        <ul class="mt-8 grid gap-4 md:grid-cols-3">
          <li
            v-for="item in fairness"
            :key="item.key"
            class="sm-card motion-interactive p-5"
          >
            <Icon :name="item.icon" class="size-6 text-success" />
            <h3 class="mt-3 text-sm font-bold">
              {{ t(`landing.fair.${item.key}.title`) }}
            </h3>
            <p class="mt-2 text-xs leading-relaxed text-content-secondary">
              {{ t(`landing.fair.${item.key}.text`) }}
            </p>
          </li>
        </ul>
      </reveal-on-scroll>
    </section>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const auth = useAuthStore();

// An illustration of the report layout, labelled as a sample on the page.
const sample = [
  { skill: "JavaScript", score: 78 },
  { skill: "Vue 3", score: 64 },
  { skill: "TypeScript", score: 52 },
  { skill: "Nuxt", score: null },
];

const steps = [
  { key: "assess", icon: "material-symbols:quiz-outline" },
  { key: "build", icon: "material-symbols:code" },
  { key: "review", icon: "material-symbols:rate-review-outline" },
  { key: "grow", icon: "material-symbols:route" },
];

const areas = [
  "HTML & accessibility",
  "CSS",
  "JavaScript",
  "TypeScript",
  "Git",
  "Vue 3",
  "Router & Pinia",
  "Nuxt",
  "Engineering habits",
];

const bands = [
  { key: "beginner", range: "0–39" },
  { key: "basic", range: "40–59" },
  { key: "juniorReady", range: "60–74" },
  { key: "intermediate", range: "75–89" },
  { key: "advanced", range: "90–100" },
];
const fairness = [
  { key: "missing", icon: "material-symbols:visibility-off-outline" },
  { key: "evidence", icon: "material-symbols:fact-check-outline" },
  { key: "human", icon: "material-symbols:verified-outline" },
];

useSeoMeta({
  title: () => t("landing.seo.title"),
  ogTitle: () => t("landing.seo.title"),
  description: () => t("landing.seo.description"),
  ogDescription: () => t("landing.seo.description"),
});
</script>