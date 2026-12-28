<template>
  <div
    class="flex gap-4 overflow-x-auto border-b border-border"
    style="scrollbar-width: none"
    role="tablist"
    :aria-label="label"
    @keydown="onKeydown"
  >
    <button
      v-for="tab in tabs"
      :key="tab.value"
      type="button"
      role="tab"
      :id="`tab-${tab.value}`"
      :aria-selected="model === tab.value"
      :aria-controls="`panel-${tab.value}`"
      :tabindex="model === tab.value ? 0 : -1"
      class="relative flex cursor-pointer items-center gap-1.5 whitespace-nowrap py-2.5 text-[13px] font-semibold"
      :class="
        model === tab.value
          ? 'text-primary'
          : 'text-content-secondary hover:text-content'
      "
      @click="model = tab.value"
    >
      {{ tab.label }}
      <span
        v-if="tab.count !== undefined"
        class="sm-num rounded-full bg-primary-soft px-2 text-[11px] text-on-primary-soft"
      >
        {{ tab.count }}
      </span>
      <span
        class="absolute inset-x-0 bottom-0 h-0.5 bg-primary transition-transform duration-(--motion-base)"
        :class="model === tab.value ? 'scale-x-100' : 'scale-x-0'"
        aria-hidden="true"
      />
    </button>
  </div>
</template>

<script lang="ts" setup>
import type { TabItem } from "../types/tab";

const props = defineProps<{ tabs: TabItem[]; label: string }>();

const model = defineModel<string>({ required: true });

// Arrow keys move between tabs; the direction follows the reading direction.
const onKeydown = (event: KeyboardEvent) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const list = event.currentTarget as HTMLElement;
  const forward =
    (event.key === "ArrowRight") !==
    (getComputedStyle(list).direction === "rtl");
  const index = props.tabs.findIndex((tab) => tab.value === model.value);
  const next =
    props.tabs[
      (index + (forward ? 1 : -1) + props.tabs.length) % props.tabs.length
    ]!;
  model.value = next.value;
  list.querySelector<HTMLElement>(`#tab-${next.value}`)?.focus();
};
</script>