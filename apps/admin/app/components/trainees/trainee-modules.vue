<template>
  <VEmptyState v-if="!roadmap" class="sm-card" icon="material-symbols:route-outline" :message="t('profile.roadmap.empty')" />
  <section v-else class="sm-card p-5">
    <div class="flex items-center justify-between gap-2">
      <h2 class="text-lg font-bold" dir="auto">{{ roadmap.name }}</h2>
      <span class="sm-num font-mono text-sm text-primary">{{ roadmap.progress }}%</span>
    </div>
    <p class="text-xs text-content-secondary">{{ t("profile.roadmap.grant") }}</p>
    <VProgress class="mt-3" :value="roadmap.progress" :label="roadmap.name" />

    <ol class="mt-4 divide-y divide-border">
      <li v-for="(module, index) in roadmap.modules" :key="module.id" class="flex items-center gap-3 py-3">
        <input
          :id="`module-${module.id}`"
          type="checkbox"
          class="size-4 accent-primary"
          :checked="module.state === 'done'"
          :disabled="!!busy"
          @change="run(module.id, () => toggle(module.id))"
        />
        <label :for="`module-${module.id}`" class="flex-1 cursor-pointer text-[13px] font-semibold">
          {{ t("common.stage", { n: index + 1 }) }} · <bdi>{{ module.title }}</bdi>
        </label>
        <VLoadingSpinner v-if="busy === module.id" />
        <VBadge :tone="tones[module.state]">{{ t(`profile.roadmap.state.${module.state}`) }}</VBadge>
      </li>
    </ol>
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useTraineeRoadmapStore();
const insights = useInsightStore();
const { show } = useToastStore();
const { busy, run } = useBusy();

const roadmap = computed(() => store.view.roadmap);
const tones = { done: "success", current: "info", locked: "neutral" } as const;

const toggle = async (id: string) => {
  const done = roadmap.value!.modules.filter((module) => module.state === "done").map((module) => module.id);
  const result = await store.setDone(done.includes(id) ? done.filter((item) => item !== id) : [...done, id]);
  await insights.load();
  show(result.ok ? t("common.saved") : t(authErrorKey(result.code)));
};
</script>
