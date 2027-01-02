<template>
  <section>
    <VAuthHeading
      icon="material-symbols:login"
      :title="t('auth.signIn.title')"
      :lead="t('auth.signIn.lead')"
    />

    <form class="mt-8 grid gap-5" novalidate @submit="onSubmit">
      <p v-if="failure" class="rounded-xl bg-danger/15 p-3 text-xs" role="alert">
        {{ t(authErrorKey(failure)) }}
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
          to="/auth/forgot-password"
          class="justify-self-end text-xs font-semibold text-primary"
        >
          {{ t("auth.signIn.forgot") }}
        </nuxt-link-locale>
      </div>
      <VSubmitButton :loading="loading" :loading-label="t('busy.signingIn')">{{ t("auth.signIn.submit") }}</VSubmitButton>
    </form>

  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const localePath = useLocalePath();
const auth = useAuthStore();

const loading = ref(false);
const failure = ref("");

const { handleSubmit, errors, defineField } = useForm<{ email: string; password: string }>({
  initialValues: { email: "", password: "" },
  validationSchema: {
    email: (value: string) => isEmail(value ?? "") || t("auth.emailError"),
    password: (value: string) => isPassword(value ?? "") || t("auth.passwordError"),
  },
});
const [email] = defineField("email");
const [password] = defineField("password");

const onSubmit = handleSubmit(async (form) => {
  loading.value = true;
  failure.value = "";
  const result = await atLeast(auth.signIn(form.email, form.password));
  loading.value = false;
  if (!result.ok) return (failure.value = result.code);
  await navigateTo(localePath("/staff"));
});

definePageMeta({ layout: "auth" });

useSeoMeta({
  title: () => t("auth.signIn.title"),
  ogTitle: () => t("auth.signIn.title"),
  description: () => t("auth.signIn.lead"),
  ogDescription: () => t("auth.signIn.lead"),
});
</script>
