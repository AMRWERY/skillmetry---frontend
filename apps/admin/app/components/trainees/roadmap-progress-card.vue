<template>
  <section class="sm-card p-5">
    <div class="flex items-center justify-between gap-2">
      <h2 class="text-lg font-bold">{{ t("profile.roadmap.title") }}</h2>
      <span v-if="roadmap" class="sm-num font-mono text-sm text-primary">{{ roadmap.progress }}%</span>
    </div>
    <VEmptyState v-if="!roadmap" icon="material-symbols:route-outline" compact :message="t('profile.roadmap.empty')" />
    <template v-else>
      <VProgress class="mt-3" :value="roadmap.progress" :label="t('profile.roadmap.title')" />
      <ol class="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
        <li
          v-for="(module, index) in roadmap.modules"
          :key="module.id"
          class="rounded-lg border p-2"
          :class="module.state === 'current' ? 'border-primary bg-primary-soft text-on-primary-soft' : 'border-transparent bg-canvas'"
          :aria-current="module.state === 'current' ? 'step' : undefined"
        >
          <p class="font-bold" :class="{ 'text-success': module.state === 'done' }">
            {{ t("common.stage", { n: index + 1 }) }}
            <template v-if="module.state === 'current'"> · {{ t("profile.roadmap.now") }}</template>
          </p>
          <bdi>{{ module.title }}</bdi>
        </li>
      </ol>
    </template>
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useTraineeRoadmapStore();
const roadmap = computed(() => store.view.roadmap);
</script>
