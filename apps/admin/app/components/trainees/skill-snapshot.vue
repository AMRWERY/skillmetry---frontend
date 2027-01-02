<template>
  <section class="sm-card p-5">
    <div class="flex flex-wrap items-start justify-between gap-2">
      <div>
        <h2 class="text-lg font-bold">{{ t("profile.skills.title") }}</h2>
        <p class="text-xs text-content-secondary">{{ t("profile.skills.subtitle") }}</p>
      </div>
      <nuxt-link-locale to="/staff/skills" class="text-xs font-semibold text-primary">{{ t("profile.skills.matrix") }}</nuxt-link-locale>
    </div>

    <VEmptyState v-if="!skills.length" icon="material-symbols:hub-outline" compact :message="t('profile.skills.empty')" />
    <ul v-else class="mt-2 divide-y divide-border">
      <li v-for="item in skills" :key="item.id" class="py-3">
        <div class="flex flex-wrap items-center gap-2">
          <bdi class="text-[13px] font-semibold">{{ item.skill }}</bdi>
          <VBadge :tone="item.score === null ? 'neutral' : proficiencyTone(item.score)">
            {{ item.score === null ? t("common.notAssessed") : t(`bands.${proficiencyBand(item.score)}`) }}
          </VBadge>
          <span class="sm-num ms-auto font-mono text-sm font-bold">{{ item.score === null ? "—" : `${item.score}%` }}</span>
        </div>
        <div class="mt-2 flex items-center gap-3">
          <VProgress class="flex-1" :value="item.score ?? 0" :tone="item.score !== null && item.score < 75 ? 'warning' : 'brand'" :label="item.skill" />
          <nuxt-link-locale v-if="item.attemptId" :to="`/staff/reviews/${item.attemptId}`" class="text-xs font-semibold text-primary">
            {{ t("profile.skills.evidence") }}
          </nuxt-link-locale>
        </div>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import type { SkillSnapshotItem } from "~/types/candidates/trainee";

const { t } = useI18n();

defineProps<{ skills: SkillSnapshotItem[] }>();
</script>
