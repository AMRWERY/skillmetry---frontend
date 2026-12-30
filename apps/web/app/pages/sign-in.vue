<template>
  <section>
    <VAuthHeading
      icon="material-symbols:login"
      :title="t('auth.signIn.title')"
      :lead="t('auth.signIn.lead')"
    />

    <form class="mt-8 grid gap-5" novalidate @submit="onSubmit">
      <p v-if="refused" class="rounded-xl bg-danger/15 p-3 text-xs" role="alert">
        {{ t("auth.signIn.refused") }}
      </p>
      <VEmailField v-model="email" :error="errors.email" />
      <div class="grid gap-2">
        <VPasswordField
          v-model="password"
          :label="t('auth.password')"
          autocomplete="current-password"
          :error="errors.password"
        />
        <nuxt-link-locale
          to="/forgot-password"
          class="justify-self-end text-xs font-semibold text-primary"
        >
          {{ t("auth.signIn.forgot") }}
        </nuxt-link-locale>
      </div>
      <VSubmitButton :loading="loading">{{ t("auth.signIn.submit") }}</VSubmitButton>
    </form>

    <div class="mt-6 flex gap-2.5 rounded-xl border border-border bg-surface p-3.5 text-xs">
      <Icon name="material-symbols:info-outline" class="size-4 shrink-0 text-info" />
      <div class="min-w-0 flex-1">
        <p class="text-content-secondary">{{ t("auth.demo") }}</p>
        <p class="mt-1 break-all font-semibold" dir="ltr">
          {{ demoAccount.email }} · {{ demoAccount.password }}
        </p>
        <button type="button" class="mt-2 cursor-pointer font-semibold text-primary" @click="fill">
          {{ t("auth.signIn.useDemo") }}
        </button>
      </div>
    </div>
    <p class="mt-4 text-center text-xs text-content-muted">
      {{ t("auth.signIn.help") }}
    </p>
  </section>
</template>

<script lang="ts" setup>
import { demoAccount } from "~/mocks/account.mock";

const { t } = useI18n();
const localePath = useLocalePath();
const auth = useAuthStore();

const loading = ref(false);
const refused = ref(false);

const { handleSubmit, errors, defineField } = useForm<{ email: string; password: string }>({
  initialValues: { email: "", password: "" },
  validationSchema: {
    email: (value: string) => isEmail(value ?? "") || t("auth.emailError"),
    password: (value: string) => isPassword(value ?? "") || t("auth.passwordError"),
  },
});
const [email] = defineField("email");
const [password] = defineField("password");

const fill = () => {
  email.value = demoAccount.email;
  password.value = demoAccount.password;
};

const onSubmit = handleSubmit(async (form) => {
  loading.value = true;
  refused.value = false;
  await new Promise((resolve) => setTimeout(resolve, 400));
  const ok = auth.signIn(form.email, form.password);
  loading.value = false;
  if (!ok) return (refused.value = true);
  await navigateTo(localePath("/home"));
});

definePageMeta({
  layout: "auth",
  middleware: () => {
    if (useAuthStore().signedIn) return navigateTo(useLocalePath()("/home"));
  },
});

useSeoMeta({
  title: () => t("auth.signIn.title"),
  ogTitle: () => t("auth.signIn.title"),
  description: () => t("auth.signIn.lead"),
  ogDescription: () => t("auth.signIn.lead"),
});
</script>
