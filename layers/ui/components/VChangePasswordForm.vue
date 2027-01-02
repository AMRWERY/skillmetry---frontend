<template>
  <section class="sm-card flex flex-col gap-4 p-5">
    <header class="flex items-center gap-3">
      <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-on-primary-soft" aria-hidden="true">
        <Icon name="material-symbols:lock-reset" class="size-5" />
      </span>
      <div>
        <h2 class="text-sm font-bold">{{ t("auth.account.title") }}</h2>
        <p class="text-xs text-content-secondary">{{ t("auth.account.lead") }}</p>
      </div>
    </header>

    <p v-if="failure" class="rounded-xl bg-danger/15 p-3 text-xs" role="alert">{{ t(failure) }}</p>

    <form class="grid flex-1 content-start gap-4" novalidate @submit="onSubmit">
      <VPasswordField v-model="current" :label="t('auth.account.current')" autocomplete="current-password" :error="errors.current" />
      <VPasswordField v-model="password" :label="t('auth.newPassword')" autocomplete="new-password" :error="errors.password" />
      <VPasswordField v-model="confirm" :label="t('auth.confirmPassword')" autocomplete="new-password" :error="errors.confirm" />
      <VSubmitButton :loading="loading" :loading-label="t('busy.changing')">{{ t("auth.account.submit") }}</VSubmitButton>
    </form>
  </section>
</template>

<script lang="ts" setup>
import type { AuthResult } from "../../core/types/auth";

const props = defineProps<{
  /** Resolves ok once the server has changed it and ended every session. */
  change: (current: string, password: string) => Promise<AuthResult>;
}>();
const emit = defineEmits<{ changed: [] }>();

const { t } = useI18n();

const { handleSubmit, errors, defineField, values } = useForm<{ current: string; password: string; confirm: string }>({
  initialValues: { current: "", password: "", confirm: "" },
  validationSchema: {
    current: (value: string) => !!value || t("auth.account.currentError"),
    password: (value: string) => isPassword(value ?? "") || t("auth.passwordError"),
    confirm: (value: string) => value === values.password || t("auth.confirmError"),
  },
});
const [current] = defineField("current");
const [password] = defineField("password");
const [confirm] = defineField("confirm");

const failure = ref("");
const loading = ref(false);

const onSubmit = handleSubmit(async (form) => {
  failure.value = "";
  loading.value = true;
  const result = await props.change(form.current, form.password);
  loading.value = false;
  if (result.ok) return emit("changed");
  failure.value = result.code === "INVALID_CREDENTIALS" ? "auth.account.wrongCurrent" : newPasswordErrorKey(result);
});
</script>
