<template>
  <section class="sm-card p-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-sm font-bold">{{ title }}</h2>
      <VSegmented v-model="view" :label="title" :options="views" />
    </div>
    <table v-if="view === 'table'" class="mt-3 w-full text-xs">
      <tbody class="divide-y divide-border">
        <tr v-for="bar in rows.rows" :key="bar.key">
          <th scope="row" class="py-1.5 text-start font-semibold"><bdi>{{ bar.label }}</bdi></th>
          <td class="sm-num py-1.5 text-end">{{ bar.value }}</td>
        </tr>
      </tbody>
    </table>
    <div v-if="view === 'table' && rows.pages > 1" class="mt-3 flex justify-end">
      <VPagination v-model:page="page" :pages="rows.pages" />
    </div>
    <ul v-if="view === 'chart'" class="mt-3 space-y-2">
      <li v-for="bar in bars" :key="bar.key" class="text-xs">
        <p class="mb-1 flex justify-between gap-2">
          <bdi>{{ bar.label }}</bdi><span class="sm-num font-bold">{{ bar.value }}</span>
        </p>
        <VProgress :value="max ? (bar.value / max) * 100 : 0" :label="bar.label" />
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import type { ReportBar } from "@skillmetry/core/types/admin";

const { t } = useI18n();

const props = defineProps<{ title: string; bars: ReportBar[] }>();

const view = ref<"chart" | "table">("chart");
const page = ref(1);
const rows = computed(() => paginate(props.bars, page.value, PAGE_SIZE));
const views = computed(() =>
  (["chart", "table"] as const).map((value) => ({ value, label: t(`reports.views.${value}`) })),
);
const max = computed(() => Math.max(0, ...props.bars.map((bar) => bar.value)));
</script>
