<template>
  <section class="sm-card p-5">
    <div class="flex items-center justify-between gap-2">
      <div>
        <h2 class="text-lg font-bold">{{ t("dashboard.gaps.title") }}</h2>
        <p class="text-xs text-content-secondary">
          {{ t("dashboard.gaps.subtitle") }}
        </p>
      </div>
      <button
        type="button"
        class="cursor-pointer whitespace-nowrap text-xs font-semibold text-primary"
        @click="notBuilt"
      >
        {{ t("dashboard.gaps.inspect") }}
      </button>
    </div>

    <VEmptyState v-if="!gaps.length" icon="material-symbols:trending-up" compact :message="t('dashboard.gaps.empty')" />
    <ul v-else class="mt-4 space-y-4">
      <li v-for="gap in gaps" :key="gap.skill">
        <div class="flex justify-between gap-2 text-xs">
          <bdi class="font-semibold">{{ gap.skill }}</bdi>
          <span class="font-mono" :class="toneTextClass[gap.tone]">
            {{
              t("dashboard.gaps.count", {
                n: gap.below + gap.notAssessed,
                percent: percentOf(gap.below + gap.notAssessed, total),
              })
            }}
          </span>
        </div>
        <VProgress
          class="my-1.5"
          :value="percentOf(gap.below + gap.notAssessed, total)"
          :label="gap.skill"
        />
        <p class="text-xs text-content-secondary">
          {{
            t("dashboard.gaps.breakdown", {
              below: gap.below,
              missing: gap.notAssessed,
            })
          }}
        </p>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import type { SkillGap } from "~/types/system/dashboard";

const { t } = useI18n();

const { notBuilt } = useToastStore();

defineProps<{ gaps: SkillGap[]; total: number }>();
</script>