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

    <profile-header :trainee="shownTrainee" :profile="profile" />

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
          <trainee-tests v-if="tab === 'assessments'" :trainee-id="trainee.id" />
          <trainee-courses
            v-else-if="tab === 'courses'"
            :trainee-id="trainee.id"
          />
          <p
            v-else-if="tab !== 'overview'"
            class="sm-card p-10 text-center text-sm text-content-secondary"
          >
            {{ t("common.notBuilt") }}
          </p>
          <p
            v-else-if="!profile"
            class="sm-card p-10 text-center text-sm text-content-secondary"
          >
            {{ t("profile.empty") }}
          </p>
          <template v-else>
            <div class="grid items-start gap-5 xl:grid-cols-5">
              <div class="min-w-0 space-y-5 xl:col-span-3">
                <profile-recommendation
                  :recommendation="profile.recommendation"
                  :approved="approved"
                  @approve="approve"
                />
                <skill-snapshot :skills="profile.skills" />
              </div>
              <div class="min-w-0 space-y-5 xl:col-span-2">
                <roadmap-progress-card
                  :roadmap="profile.roadmap"
                  :current="profile.currentStage.number"
                />
                <recent-submission :submission="profile.submission" />
                <trainee-timeline :events="profile.timeline" />
              </div>
            </div>
            <trainee-notes
              :name="trainee.name"
              :feedback="profile.feedback"
              :note="profile.privateNote"
            />
          </template>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { traineeProfiles, trainees } from "~/mocks/trainee.mock";
import type { TabItem } from "@skillmetry/ui/types/tab";
import type { Trainee } from "~/types/trainee";

const { t } = useI18n();
const route = useRoute();

const { show } = useToastStore();
const reviews = useReviewStore();

// The middleware above has already rejected unknown ids.
const trainee = trainees.find((x) => x.id === route.params.id)!;
const profile = traineeProfiles[trainee.id];

const tab = ref("overview");

const tabs = computed<TabItem[]>(() =>
  ["overview", "assessments", "courses", "skills", "roadmap", "activity"].map((value) => ({
    value,
    label: t(`profile.tabs.${value}`),
    count:
      value === "assessments"
        ? reviews.byTrainee(trainee.id).length
        : undefined,
  })),
);

const approved = ref(false);
// Approving clears the "awaiting approval" badge in the header too.
const shownTrainee = computed<Trainee>(() =>
  approved.value ? { ...trainee, status: "active" } : trainee,
);

const approve = () => {
  approved.value = true;
  show(t("cohort.recommendation.approvedDemo"));
};

definePageMeta({
  layout: "staff",
  crumbs: ["nav.trainees"],
  // Runs before render, so the server and the browser agree on the breadcrumb.
  middleware: (to) => {
    const trainee = trainees.find((x) => x.id === to.params.id);
    if (!trainee)
      return abortNavigation(
        createError({ statusCode: 404, statusMessage: "Trainee not found" }),
      );
    to.meta.crumbTitle = trainee.name;
  },
});

useSeoMeta({
  title: () => trainee.name,
  ogTitle: () => trainee.name,
  description: () => t("profile.seoDescription", { name: trainee.name }),
  ogDescription: () => t("profile.seoDescription", { name: trainee.name }),
});
</script>