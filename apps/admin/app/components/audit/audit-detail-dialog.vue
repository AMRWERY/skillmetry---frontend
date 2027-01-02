<template>
  <VDialog v-model="open" :title="t('audit.detail')">
    <template v-if="entry">
      <p class="font-semibold text-content" dir="auto">{{ entry.target }}</p>
      <p class="mt-1 text-xs">
        {{ entry.actor }} · {{ t(`audit.actions.${entry.action}`) }} ·
        <bdi>{{ entry.requestId }}</bdi>
      </p>
      <VEmptyState v-if="!changes.length" icon="material-symbols:difference-outline" compact :message="t('audit.noChanges')" />
      <dl v-else class="mt-3 max-h-[50vh] space-y-2 overflow-y-auto">
        <div v-for="change in changes" :key="change.field" class="rounded-lg border border-border p-2 text-xs">
          <dt class="font-bold text-content" dir="ltr">{{ change.field }}</dt>
          <dd class="mt-1 break-words">{{ t("audit.before") }}: <bdi>{{ change.before }}</bdi></dd>
          <dd class="break-words">{{ t("audit.after") }}: <bdi>{{ change.after }}</bdi></dd>
        </div>
      </dl>
    </template>
    <template #actions>
      <button type="button" class="sm-btn sm-btn-secondary" @click="open = false">
        {{ t("common.close") }}
      </button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
import type { AuditEntry } from "@skillmetry/core/types/admin";

const { t } = useI18n();

const props = defineProps<{ entry?: AuditEntry }>();

const open = defineModel<boolean>({ required: true });

const show = (value: unknown) =>
  value === undefined ? "—" : typeof value === "object" ? JSON.stringify(value) : String(value);

const changes = computed(() => {
  const before = props.entry?.before ?? {};
  const after = props.entry?.after ?? {};
  return [...new Set([...Object.keys(before), ...Object.keys(after)])]
    .filter((field) => show(before[field]) !== show(after[field]))
    .map((field) => ({ field, before: show(before[field]), after: show(after[field]) }));
});
</script>
