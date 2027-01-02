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
      <VEmailField v-model="email" :error="errors.email" placeholder="name@code95.com" />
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

    <p class="mt-6 text-center text-xs text-content-muted">
      {{ t("auth.signIn.noAccount") }}
      <nuxt-link-locale to="/auth/register" class="font-semibold text-primary">
        {{ t("auth.register.submit") }}
      </nuxt-link-locale>
    </p>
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
    email: (value: string) => isWorkEmail(value ?? "") || t("auth.workEmailError"),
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
