<template>
  <label class="grid gap-1.5 text-xs font-semibold">
    {{ t("auth.email") }}
    <!-- Email and password are always left to right, so their icons stay on the left. -->
    <span class="relative flex" dir="ltr">
      <Icon
        name="material-symbols:mail-outline"
        class="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-content-secondary"
      />
      <input
        v-model="model"
        type="email"
        autocomplete="username"
        class="sm-input min-h-12 pl-10"
        :placeholder="placeholder"
        :aria-invalid="!!error"
      />
    </span>
    <span v-if="error" class="text-danger" role="alert">{{ error }}</span>
  </label>
</template>

<script lang="ts" setup>
const { t } = useI18n();

withDefaults(defineProps<{ error?: string; placeholder?: string }>(), {
  placeholder: "name@example.com",
});

const model = defineModel<string>({ required: true });
</script>
