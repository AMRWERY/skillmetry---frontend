<template>
  <section class="sm-card p-4">
    <h2 class="text-sm font-bold">{{ t("versions.title") }}</h2>
    <ul class="mt-2 space-y-1">
      <li v-for="version in [...versions].reverse()" :key="version.number">
        <button
          type="button"
          class="sm-btn w-full justify-between hover:bg-surface-hover"
          :class="version.number === selected ? 'border-border bg-surface-hover' : ''"
          :aria-pressed="version.number === selected"
          @click="selected = version.number"
        >
          <span class="sm-num">{{ t("versions.number", { n: version.number }) }}</span>
          <span class="text-content-secondary">{{
            version.publishedOn ? formatDate(version.publishedOn, locale) : t("versions.draft")
          }}</span>
        </button>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
const { t, locale } = useI18n();

defineProps<{ versions: { number: number; publishedOn?: string }[] }>();

const selected = defineModel<number>({ required: true });
</script>
