<template>
  <section class="sm-card p-5">
    <h2 class="text-sm font-bold">{{ t("assignment.heading") }}</h2>
    <VEmptyState v-if="!store.assignments.length" icon="material-symbols:assignment-outline" compact :message="t('assignment.empty')" />
    <ul v-else class="mt-2 divide-y divide-border">
      <li v-for="item in store.assignments" :key="item.id" class="flex flex-wrap items-center gap-2 py-2 text-xs">
        <bdi class="me-auto font-semibold">{{ item.name }}</bdi>
        <span class="text-content-secondary">{{ t("versions.number", { n: item.version }) }}</span>
        <span class="text-content-secondary">{{ t("learning.due", { date: formatDate(item.dueOn, locale) }) }}</span>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
const { t, locale } = useI18n();
const store = useCandidateStore();
</script>
