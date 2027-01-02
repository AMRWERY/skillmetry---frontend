<template>
  <form class="grid gap-5" novalidate @submit="onSubmit">
    <VPasswordField
      v-model="password"
      :label="t('auth.newPassword')"
      autocomplete="new-password"
      :error="errors.password"
    />
    <VPasswordField
      v-model="confirm"
      :label="t('auth.confirmPassword')"
      autocomplete="new-password"
      :error="errors.confirm"
    />
    <VSubmitButton :loading="loading" :loading-label="t('busy.changing')">{{ submitLabel }}</VSubmitButton>
  </form>
</template>

<script lang="ts" setup>
const { t } = useI18n();

defineProps<{ submitLabel: string; loading?: boolean }>();
const emit = defineEmits<{ done: [password: string] }>();

const { handleSubmit, errors, defineField, values } = useForm<{
  password: string;
  confirm: string;
}>({
  initialValues: { password: "", confirm: "" },
  validationSchema: {
    password: (value: string) => isPassword(value ?? "") || t("auth.passwordError"),
    confirm: (value: string) => value === values.password || t("auth.confirmError"),
  },
});
const [password] = defineField("password");
const [confirm] = defineField("confirm");

const onSubmit = handleSubmit((form) => emit("done", form.password));
</script>
