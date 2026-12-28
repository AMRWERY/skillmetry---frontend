<template>
  <section class="mx-auto max-w-sm px-4 py-16">
    <h1 class="text-2xl font-bold">{{ t("signIn.heading") }}</h1>
    <p class="mt-1 text-sm text-content-secondary">{{ t("signIn.lead") }}</p>

    <form class="sm-card mt-6 grid gap-4 p-5" novalidate @submit="onSubmit">
      <label class="grid gap-1.5 text-xs font-semibold">
        {{ t("signIn.email") }}
        <input
          v-model="email"
          type="email"
          autocomplete="username"
          dir="ltr"
          class="sm-input"
          :aria-invalid="!!errors.email"
        />
        <span v-if="errors.email" class="text-danger" role="alert">{{
          errors.email
        }}</span>
      </label>
      <label class="grid gap-1.5 text-xs font-semibold">
        {{ t("signIn.password") }}
        <input
          v-model="password"
          type="password"
          autocomplete="current-password"
          dir="ltr"
          class="sm-input"
          :aria-invalid="!!errors.password"
        />
        <span v-if="errors.password" class="text-danger" role="alert">{{
          errors.password
        }}</span>
      </label>
      <button type="submit" class="sm-btn sm-btn-primary min-h-11 text-sm">
        {{ t("signIn.submit") }}
      </button>
    </form>

    <p class="mt-4 rounded-lg bg-info/15 p-3 text-xs">{{ t("signIn.demo") }}</p>
    <p class="mt-3 text-xs text-content-muted">{{ t("landing.invite") }}</p>
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const localePath = useLocalePath();
const auth = useAuthStore();

const { handleSubmit, errors, defineField } = useForm<{
  email: string;
  password: string;
}>({
  validationSchema: {
    email: (value: string) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value ?? "") || t("signIn.emailError"),
    password: (value: string) =>
      (value ?? "").length >= 8 || t("signIn.passwordError"),
  },
});
const [email] = defineField("email");
const [password] = defineField("password");

const onSubmit = handleSubmit(async () => {
  auth.signIn();
  await navigateTo(localePath("/home"));
});

useSeoMeta({
  title: () => t("signIn.seo.title"),
  ogTitle: () => t("signIn.seo.title"),
  description: () => t("signIn.seo.description"),
  ogDescription: () => t("signIn.seo.description"),
});

definePageMeta({
  middleware: () => {
    if (useAuthStore().signedIn) return navigateTo(useLocalePath()("/home"));
  },
});
</script>