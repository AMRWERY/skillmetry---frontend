<template>
  <section class="sm-card p-5">
    <h2 class="text-lg font-bold">{{ t("profile.skills.title") }}</h2>
    <p class="text-xs text-content-secondary">
      {{ t("profile.skills.subtitle") }}
    </p>
    <button
      type="button"
      class="mt-2 cursor-pointer text-xs font-semibold text-primary"
      @click="notBuilt"
    >
      {{ t("profile.skills.matrix") }}
    </button>

    <ul class="mt-2 divide-y divide-border">
      <li v-for="item in skills" :key="item.skill" class="py-3">
        <div class="flex flex-wrap items-center gap-2">
          <bdi class="text-[13px] font-semibold">{{ item.skill }}</bdi>
          <VBadge
            :tone="
              item.score === null ? 'neutral' : proficiencyTone(item.score)
            "
          >
            {{
              item.score === null
                ? t("common.notAssessed")
                : t(`bands.${proficiencyBand(item.score)}`)
            }}
          </VBadge>
          <span class="ms-auto font-mono text-xs text-content-secondary">
            {{
              t("profile.skills.coverage", {
                verified: item.verified,
                expected: item.expected,
                percent: percentOf(item.verified, item.expected),
              })
            }}
          </span>
          <span class="sm-num font-mono text-sm font-bold">{{
            item.score === null ? "—" : `${item.score}%`
          }}</span>
        </div>
        <div class="mt-2 flex items-center gap-3">
          <VProgress
            class="flex-1"
            :value="item.score ?? 0"
            :tone="item.score !== null && item.score < 75 ? 'warning' : 'brand'"
            :label="item.skill"
          />
          <span
            v-if="item.awaitingStage"
            class="text-xs text-content-secondary"
          >
            {{ t("profile.skills.awaiting", { n: item.awaitingStage }) }}
          </span>
          <button
            v-else
            type="button"
            class="cursor-pointer text-xs font-semibold text-primary"
            @click="notBuilt"
          >
            {{ t("profile.skills.evidence") }}
          </button>
        </div>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import type { SkillSnapshotItem } from "~/types/candidates/trainee";

const { t } = useI18n();

const { notBuilt } = useToastStore();

defineProps<{ skills: SkillSnapshotItem[] }>();
</script>