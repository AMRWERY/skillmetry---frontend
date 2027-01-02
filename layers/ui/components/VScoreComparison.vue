<template>
  <VEmptyState v-if="!rows.length" icon="material-symbols:compare-arrows" compact :message="t('comparison.empty')" />
  <div v-else class="overflow-x-auto">
    <table class="w-full text-xs">
      <thead class="border-b border-border text-content-secondary">
        <tr>
          <th scope="col" class="py-2 text-start font-semibold">
            {{ t("comparison.skill") }}
          </th>
          <th
            v-for="column in ['first', 'latest', 'change']"
            :key="column"
            scope="col"
            class="ps-3 py-2 text-end font-semibold"
          >
            {{ t(`comparison.${column}`) }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border">
        <tr v-for="row in rows" :key="row.skill">
          <th scope="row" class="py-2 text-start font-semibold">
            <bdi>{{ names?.[row.skill] ?? skillNames[row.skill] ?? row.skill }}</bdi>
          </th>
          <td class="ps-3 py-2 text-end">
            <span v-if="row.first !== null" class="sm-num" dir="ltr"
              >{{ row.first }}%</span
            >
            <span v-else>{{ t("common.notAssessed") }}</span>
          </td>
          <td class="ps-3 py-2 text-end">
            <span v-if="row.latest !== null" class="sm-num font-bold" dir="ltr"
              >{{ row.latest }}%</span
            >
            <span v-else>{{ t("common.notAssessed") }}</span>
          </td>
          <td
            class="ps-3 py-2 text-end font-bold"
            :class="changeClass(row.change)"
          >
            <span class="sm-num" dir="ltr">{{ signed(row.change) }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts" setup>
import type { SkillDelta } from "../../core/types/learning";

const { t } = useI18n();

defineProps<{ rows: SkillDelta[]; names?: Record<string, string> }>();

const signed = (change: number | null) => {
  if (change === null) return "—";
  return change > 0 ? `+${change}` : String(change);
};

const changeClass = (change: number | null) => {
  if (!change) return "text-content-secondary";
  return change > 0 ? "text-success" : "text-danger";
};
</script>