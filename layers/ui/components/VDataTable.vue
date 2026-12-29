<template>
  <!-- Stacked below lg; on a narrow desktop a wide table scrolls inside its card. -->
  <section class="sm-card overflow-x-auto">
    <p
      v-if="!rows.length"
      class="px-4 py-12 text-center text-sm text-content-secondary"
    >
      {{ empty }}
    </p>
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
          v-for="row in rows"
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
  </section>
</template>

<script lang="ts" setup generic="T extends { id: string }">
import type { TableColumn } from "../types/table";

defineProps<{ columns: TableColumn[]; rows: T[]; empty: string }>();
</script>
