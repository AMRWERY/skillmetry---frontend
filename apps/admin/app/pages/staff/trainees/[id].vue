<template>
  <div class="sm-stagger space-y-5">
    <nuxt-link-locale
      to="/staff/trainees"
      class="inline-flex items-center gap-1 text-xs font-semibold text-primary"
    >
      <Icon
        name="material-symbols:arrow-back"
        class="sm-arrow-back size-4 rtl:-scale-x-100"
      />
      {{ t("profile.back") }}
    </nuxt-link-locale>

    <p v-if="!candidate" class="sm-card p-10 text-center text-sm text-danger" role="alert">
      {{ t(authErrorKey(store.failure)) }}
    </p>
    <template v-else>
    <profile-header :candidate="candidate" />

    <VTabs v-model="tab" :tabs="tabs" :label="t('profile.tabs.label')" />

    <!-- Wrapper: keeps the page's entrance animation off the elements being swapped. -->
    <div>
      <Transition name="sm-swap" mode="out-in">
        <div
          :id="`panel-${tab}`"
          :key="tab"
          role="tabpanel"
          :aria-labelledby="`tab-${tab}`"
          class="space-y-5"
        >
          <template v-if="tab === 'assessments'">
            <trainee-assignments />
            <trainee-tests :trainee-id="candidate.id" />
          </template>
          <trainee-courses v-else-if="tab === 'courses'" :trainee-id="candidate.id" />
          <p v-else-if="tab !== 'overview'" class="sm-card p-10 text-center text-sm text-content-secondary">
            {{ t("common.notBuilt") }}
          </p>
          <template v-else>
            <p class="sm-card p-10 text-center text-sm text-content-secondary">{{ t("profile.empty") }}</p>
            <trainee-notes :name="candidate.name" :note="candidate.note" />
          </template>
        </div>
      </Transition>
    </div>
    </template>
  </div>
</template>

<script lang="ts" setup>
import type { TabItem } from "@skillmetry/ui/types/tab";

const { t } = useI18n();
const store = useCandidateStore();
const reviews = useReviewStore();

const candidate = computed(() => store.current);

const tab = ref("overview");

const tabs = computed<TabItem[]>(() =>
  ["overview", "assessments", "courses", "skills", "roadmap", "activity"].map((value) => ({
    value,
    label: t(`profile.tabs.${value}`),
    count:
      value === "assessments"
        ? reviews.byTrainee(candidate.value?.id ?? "").length
        : undefined,
  })),
);

definePageMeta({
  layout: "staff",
  crumbs: ["nav.trainees"],
  // Runs before render, so the server and the browser agree on the breadcrumb.
  middleware: async (to) => {
    const store = useCandidateStore();
    const redirect = useSignInRedirect();
    const id = String(to.params.id);
    const [result] = await Promise.all([
      store.open(id),
      useReviewStore().load(),
      useCourseStore().load(),
      useRetestStore().load(id),
      useSkillStore().load(),
    ]);
    if (!result.ok && result.code === "NOT_FOUND")
      return abortNavigation(createError({ statusCode: 404, statusMessage: "Trainee not found", fatal: true }));
    to.meta.crumbTitle = store.current?.name;
    return redirect();
  },
});

const title = () => candidate.value?.name ?? t("trainees.title");
useSeoMeta({
  title,
  ogTitle: title,
  description: () => t("profile.seoDescription", { name: title() }),
  ogDescription: () => t("profile.seoDescription", { name: title() }),
});
</script>
