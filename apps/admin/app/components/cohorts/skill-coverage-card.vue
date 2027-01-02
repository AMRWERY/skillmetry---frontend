<template>
  <section class="sm-card p-5">
    <h2 class="text-base font-bold">{{ t("cohort.coverage.title") }}</h2>
    <p class="text-xs text-content-secondary">
      {{ t("cohort.coverage.subtitle") }}
    </p>
    <VEmptyState v-if="!items.length" icon="material-symbols:hub-outline" compact :message="t('cohort.coverage.empty')" />
    <ul v-else class="mt-4 space-y-4">
      <li v-for="item in items" :key="item.skill">
        <div class="flex justify-between gap-2 text-xs">
          <bdi class="font-semibold">{{ item.skill }}</bdi>
          <span class="sm-num font-mono">{{ item.score === null ? "—" : `${item.score}%` }}</span>
        </div>
        <VProgress class="my-1.5" :value="item.score ?? 0" :label="item.skill" />
        <p class="text-xs text-content-secondary">
          {{ item.score === null ? t("common.notAssessed") : t(`bands.${proficiencyBand(item.score)}`) }} ·
          {{
            t("cohort.coverage.assessed", {
              n: item.assessed,
              total,
              missing: item.notAssessed,
            })
          }}
        </p>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import type { SkillCoverageItem } from "~/types/candidates/cohort";

const { t } = useI18n();

defineProps<{ items: SkillCoverageItem[]; total: number }>();
</script>