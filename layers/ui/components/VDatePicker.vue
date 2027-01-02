<template>
  <div class="sm-datepicker">
    <VueDatePicker
      v-model="model"
      model-type="yyyy-MM-dd"
      auto-apply
      :time-config="{ enableTimePicker: false }"
      :formats="{ input: 'd MMM yyyy' }"
      :locale="locale === 'ar' ? ar : enUS"
      :week-start="0"
      :dark="theme === 'dark'"
      :min-date="min ? new Date(`${min}T00:00:00`) : undefined"
      :floating="floating"
      :input-attrs="{ clearable: false, autocomplete: 'off' }"
      :aria-labels="label ? { input: label } : undefined"
      :placeholder="t('common.selectDate')"
    />
  </div>
</template>

<script lang="ts" setup>
import { VueDatePicker } from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";
import { ar, enUS } from "date-fns/locale";

defineProps<{
  /** Earliest selectable day, as yyyy-MM-dd. */
  min?: string;
  /** Names the field for screen readers. */
  label?: string;
}>();

/** A day as yyyy-MM-dd, or "" when none is chosen. */
const model = defineModel<string>({ required: true });

const { t, locale } = useI18n();
const { theme } = storeToRefs(useUiStore());

// Move the calendar up or down as needed, so a short window never cuts it off.
const floating = { flip: true, shift: { crossAxis: true, padding: 8 } };
</script>

<style>
/* A dialog clips what sticks out of it, which would cut the calendar in half. */
dialog:has(.sm-datepicker) {
  overflow: visible;
}
.sm-datepicker .dp--theme-light,
.sm-datepicker .dp--theme-dark {
  --dp-font-family: inherit;
  --dp-font-size: 0.875rem;
  --dp-background-color: var(--sm-surface);
  --dp-text-color: var(--sm-text);
  --dp-icon-color: var(--sm-text);
  --dp-primary-color: var(--sm-primary);
  --dp-primary-text-color: var(--sm-on-primary);
  --dp-border-color: var(--sm-border-strong);
  --dp-menu-border-color: var(--sm-border);
  --dp-hover-color: var(--sm-surface-hover);
  --dp-hover-text-color: var(--sm-text);
  --dp-border-radius: var(--sm-radius-control);
}

.sm-datepicker .dp--input {
  min-height: 2.75rem;
  background: var(--sm-canvas);
}
/* Arabic day names are whole words; at full size they run into each other. */
html[lang^="ar"] .sm-datepicker .dp--calendar-header-item {
  font-size: 0.625rem;
}
</style>