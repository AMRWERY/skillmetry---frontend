<template>
  <VNotFound
    v-if="!doc || !content"
    to="/staff/roadmaps"
    :message="t('roadmaps.notFound')"
    :link-label="t('nav.roadmaps')"
  />
  <div v-else class="space-y-5">
    <page-heading :title="content.name || t('common.untitled')" :subtitle="t('roadmaps.builderSubtitle')">
      <button type="button" class="sm-btn sm-btn-secondary" @click="previewing = true">{{ t("roadmaps.preview") }}</button>
      <button v-if="!locked" type="button" class="sm-btn sm-btn-primary" :disabled="!!busy" @click="run('publish', publish)"><VLoadingSpinner v-if="busy === 'publish'" />{{ busy === "publish" ? t("busy.publishing") : t("common.publish") }}</button>
      <button v-else-if="latest(doc).publishedOn" type="button" class="sm-btn sm-btn-primary" :disabled="!!busy" @click="run('draft', startDraft)">
        <VLoadingSpinner v-if="busy === 'draft'" />{{ busy === "draft" ? t("busy.creating") : t("versions.newDraft") }}
      </button>
    </page-heading>
    <p v-if="locked" class="rounded-lg bg-info/15 p-3 text-xs">{{ t("versions.locked") }}</p>

    <div class="grid gap-5 lg:grid-cols-[16rem_1fr] xl:grid-cols-[16rem_1fr_16rem]">
      <fieldset class="grid min-w-0 content-start gap-3" :disabled="locked">
        <label class="grid gap-1 text-xs font-semibold">
          {{ t("roadmaps.form.name") }}
          <input v-model="content.name" class="sm-input" dir="auto" maxlength="100" />
        </label>
        <VEmptyState v-if="!content.modules.length" icon="material-symbols:route" compact :message="t('roadmaps.noModules')" />
        <ol class="space-y-2">
          <li v-for="(item, index) in content.modules" :key="item.id" class="sm-card flex flex-wrap items-center gap-2 p-2">
            <span class="sm-num text-xs text-content-secondary">{{ index + 1 }}</span>
            <!-- A link-like button that stays usable while a published version is shown. -->
            <span
              role="button"
              tabindex="0"
              class="min-w-0 flex-1 cursor-pointer text-xs font-semibold"
              :class="item.id === selected ? 'text-primary' : ''"
              :aria-pressed="item.id === selected"
              dir="auto"
              @click="selected = item.id"
              @keydown.enter="selected = item.id"
              @keydown.space.prevent="selected = item.id"
              >{{ item.title || t("common.untitled") }}</span
            >
            <reorder-buttons
              v-if="!locked"
              :index="index"
              :count="content.modules.length"
              @move="content.modules = moveItem(content.modules, index, $event)"
              @remove="removeModule(item.id)"
            />
          </li>
        </ol>
        <button type="button" class="sm-btn sm-btn-secondary justify-self-start" @click="addModule">
          {{ t("roadmaps.addModule") }}
        </button>
      </fieldset>

      <fieldset class="min-w-0" :disabled="locked">
        <module-editor v-if="current" :key="current.id" v-model="content.modules[currentIndex]!" :others="others" />
      </fieldset>

      <div class="grid content-start gap-4 lg:col-span-2 xl:col-span-1">
        <section class="sm-card p-4">
          <h2 class="text-sm font-bold">{{ t("roadmaps.checklist") }}</h2>
          <p v-if="!checks.length" class="mt-2 flex items-center gap-2 text-xs">
            <Icon name="material-symbols:check-circle-outline" class="size-4 text-success" />
            {{ t("roadmaps.ready") }}
          </p>
          <ul v-else class="mt-2 space-y-1">
            <li v-for="(check, index) in checks" :key="index">
              <button type="button" class="cursor-pointer text-start text-xs text-danger" @click="check.moduleId && (selected = check.moduleId)">
                <template v-if="check.moduleId"><bdi>{{ titleOf(check.moduleId) }}</bdi>: </template>
                {{ t(`roadmaps.issues.${check.code}`) }}
              </button>
            </li>
          </ul>
        </section>
        <version-history v-model="shown" :versions="doc.versions" />
      </div>
    </div>

    <VDialog v-model="previewing" :title="t('roadmaps.preview')">
      <ol class="max-h-[60vh] space-y-3 overflow-y-auto">
        <li v-for="(item, index) in content.modules" :key="item.id" class="rounded-lg border border-border p-3 text-xs">
          <p class="font-bold text-content">
            <span class="sm-num">{{ index + 1 }}.</span> <bdi>{{ item.title }}</bdi> ·
            {{ t("roadmaps.hours", { n: item.effortHours }) }}
          </p>
          <ul class="mt-1 list-inside list-disc">
            <li v-for="(line, i) in [...item.objectives, ...item.lessons, ...item.tasks].filter(Boolean)" :key="i" dir="auto">{{ line }}</li>
          </ul>
          <a v-for="resource in item.resources.filter((r) => isWebUrl(r.url))" :key="resource.url" :href="resource.url" target="_blank" rel="noopener noreferrer" class="block text-primary">
            <bdi>{{ resource.title }}</bdi>
          </a>
        </li>
      </ol>
      <template #actions>
        <button type="button" class="sm-btn sm-btn-secondary" @click="previewing = false">{{ t("common.close") }}</button>
      </template>
    </VDialog>
  </div>
</template>

<script lang="ts" setup>
import type { RoadmapContent } from "@skillmetry/core/types/authoring";

const { t } = useI18n();
const route = useRoute();
const store = useRoadmapStore();
const { show } = useToastStore();

const id = String(route.params.id);
const doc = computed(() => store.find(id));

const shown = ref(doc.value ? latest(doc.value).number : 0);
const content = ref<RoadmapContent>();
const selected = ref("");

const version = computed(() => doc.value?.versions.find((item) => item.number === shown.value));
const locked = computed(() => !!version.value?.publishedOn);

const load = () => {
  content.value = version.value && JSON.parse(JSON.stringify(version.value.content));
  selected.value = content.value?.modules[0]?.id ?? "";
};
watch(shown, load, { immediate: true });
watch(content, (value) => value && !locked.value && store.saveContent(id, value), { deep: true });

const currentIndex = computed(() => content.value?.modules.findIndex((item) => item.id === selected.value) ?? -1);
const current = computed(() => content.value?.modules[currentIndex.value]);
const others = computed(() => content.value?.modules.filter((item) => item.id !== selected.value) ?? []);

const checks = computed(() => (content.value && !locked.value ? roadmapIssues(content.value) : []));
const titleOf = (moduleId: string) =>
  content.value?.modules.find((item) => item.id === moduleId)?.title || t("common.untitled");

const addModule = () => {
  const moduleId = `m-${Date.now()}`;
  content.value?.modules.push({
    id: moduleId, title: "", objectives: [], prerequisiteIds: [], effortHours: 4,
    lessons: [], resources: [], tasks: [], checkpoint: "", criteria: [],
  });
  selected.value = moduleId;
};

const removeModule = (moduleId: string) => {
  if (!content.value) return;
  content.value.modules = content.value.modules
    .filter((item) => item.id !== moduleId)
    .map((item) => ({ ...item, prerequisiteIds: item.prerequisiteIds.filter((other) => other !== moduleId) }));
  if (selected.value === moduleId) selected.value = content.value.modules[0]?.id ?? "";
};

const previewing = ref(false);

const { busy, run } = useBusy();
const publish = async () => {
  if (checks.value.length || !(await store.publish(id))) return show(t("roadmaps.fixFirst"));
  load();
  show(t("versions.publishedToast"));
};

const startDraft = async () => {
  await store.startDraft(id);
  shown.value = latest(doc.value!).number;
};

onBeforeUnmount(() => void store.flush());

// A refresh or closed tab skips unmounting: save now, and ask before losing anything.
useEventListener("beforeunload", (event: BeforeUnloadEvent) => {
  if (!store.hasUnsaved()) return;
  void store.flush();
  event.preventDefault();
});

useSeoMeta({
  title: () => content.value?.name || t("roadmaps.title"),
  ogTitle: () => content.value?.name || t("roadmaps.title"),
  description: () => t("roadmaps.builderSubtitle"),
  ogDescription: () => t("roadmaps.builderSubtitle"),
});
</script>
