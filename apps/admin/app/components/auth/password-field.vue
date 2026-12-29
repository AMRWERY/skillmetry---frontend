<template>
  <label class="grid gap-1.5 text-xs font-semibold">
    {{ label }}
    <span class="relative flex" dir="ltr">
      <Icon
        name="material-symbols:lock-outline"
        class="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-content-secondary"
      />
      <input
        v-model="model"
        :type="shown ? 'text' : 'password'"
        :autocomplete="autocomplete"
        class="sm-input min-h-12 pl-10 pr-11"
        placeholder="••••••••"
        :aria-invalid="!!error"
      />
      <button
        type="button"
        class="absolute inset-y-0 right-0 cursor-pointer rounded-lg px-3.5 text-content-secondary hover:text-content"
        :aria-label="t('auth.showPassword')"
        :aria-pressed="shown"
        @click="shown = !shown"
      >
        <Icon
          :name="shown ? 'material-symbols:visibility-off-outline' : 'material-symbols:visibility-outline'"
          class="size-4"
        />
      </button>
    </span>
    <span v-if="error" class="text-danger" role="alert">{{ error }}</span>
  </label>
</template>

<script lang="ts" setup>
const { t } = useI18n();

defineProps<{ label: string; autocomplete: string; error?: string }>();

const model = defineModel<string>({ required: true });
const shown = ref(false);
</script>
