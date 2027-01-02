<template>
  <!-- In a small card or a dialog: one quiet row. -->
  <div
    v-if="compact"
    class="flex items-center gap-3 rounded-xl border border-dashed border-border p-4 text-start"
  >
    <span
      class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"
    >
      <Icon :name="shown" class="size-5" aria-hidden="true" />
    </span>
    <p class="min-w-0 text-xs text-content-secondary">{{ message }}</p>
    <slot />
  </div>

  <div
    v-else
    class="relative isolate grid justify-items-center gap-4 overflow-hidden px-6 py-12 text-center"
  >
    <div class="relative grid h-32 w-44 place-items-center" aria-hidden="true">
      <span class="absolute size-32 rounded-full bg-primary/20 blur-2xl" />
      <span
        class="absolute size-32 rounded-full border border-dashed border-primary/30"
      />
      <!-- Two blank sheets fanned out behind the icon: nothing filed yet. -->
      <span
        class="absolute start-6 top-8 h-20 w-16 -rotate-12 rounded-xl border border-border bg-surface-elevated shadow-md rtl:rotate-12"
      />
      <span
        class="absolute end-6 top-8 h-20 w-16 rotate-12 rounded-xl border border-border bg-surface-elevated shadow-md rtl:-rotate-12"
      />
      <span
        class="relative grid size-20 place-items-center rounded-2xl bg-linear-to-br from-[#5042CB] to-[#7667F7] text-white shadow-xl shadow-[#7667F7]/35"
      >
        <Icon :name="shown" class="size-9" />
      </span>
      <span class="absolute start-3 top-4 size-2 rounded-full bg-primary/70" />
      <span
        class="absolute end-4 bottom-3 size-2.5 rounded-full border-2 border-primary/60"
      />
    </div>
    <p class="max-w-sm text-sm font-semibold text-balance text-content">
      {{ message }}
    </p>
    <slot />
  </div>
</template>

<script lang="ts" setup>
/** What a list, table or card shows when it has nothing. Add `sm-card` when it stands on its own. */
const props = defineProps<{
  message: string;
  icon?: string;
  compact?: boolean;
}>();

const shown = computed(() => props.icon ?? "material-symbols:inbox-outline");
</script>