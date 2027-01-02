<template>
  <!-- Stacked below lg; on a narrow desktop a wide table scrolls inside its card. -->
  <section class="sm-card overflow-x-auto">
    <VEmptyState v-if="!rows.length" icon="material-symbols:inbox-outline" :message="empty" />
    <table v-else class="block w-full text-start text-xs lg:table">
      <thead class="sr-only lg:not-sr-only lg:table-header-group">
        <tr class="lg:border-b lg:border-border">
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            class="p-3 text-start font-semibold text-content-secondary"
          >
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody class="block divide-y divide-border lg:table-row-group">
        <tr
          v-for="row in view.rows"
          :key="row.id"
          class="motion-color block p-2 hover:bg-surface-hover lg:table-row lg:p-0"
        >
          <td
            v-for="column in columns"
            :key="column.key"
            class="flex items-center justify-between gap-3 px-2 py-1.5 lg:table-cell lg:p-3 lg:align-middle"
          >
            <span class="font-semibold text-content-secondary lg:hidden">{{
              column.label
            }}</span>
            <div class="min-w-0 text-end lg:text-start">
              <slot :name="column.key" :row="row" />
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <footer v-if="view.pages > 1" class="flex justify-end border-t border-border p-3">
      <VPagination v-model:page="page" :pages="view.pages" />
    </footer>
  </section>
</template>

<script lang="ts" setup generic="T extends { id: string }">
import type { TableColumn } from "../types/table";

const props = defineProps<{ columns: TableColumn[]; rows: T[]; empty: string }>();

const page = ref(1);
const view = computed(() => paginate(props.rows, page.value, PAGE_SIZE));
// A search or filter changes how many there are: start again from the first page.
watch(
  () => props.rows.length,
  () => (page.value = 1),
);
</script>
