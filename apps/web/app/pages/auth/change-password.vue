<template>
  <section>
    <VAuthHeading
      icon="material-symbols:lock-reset"
      :title="t('auth.change.title')"
      :lead="t('auth.change.lead')"
    />

    <p v-if="failure" class="mt-8 rounded-xl bg-danger/15 p-3 text-xs" role="alert">
      {{ t(failure) }}
    </p>
    <VNewPasswordForm class="mt-8" :loading="loading" :submit-label="t('auth.change.submit')" @done="save" />

    <button
      type="button"
      class="mt-6 w-full cursor-pointer text-center text-xs font-semibold text-primary"
      @click="signOut"
    >
      {{ t("profile.signOut") }}
    </button>
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const localePath = useLocalePath();
const auth = useAuthStore();
const { show } = useToastStore();

const failure = ref("");
const loading = ref(false);

const save = async (password: string) => {
  failure.value = "";
  loading.value = true;
  const result = await auth.changePassword(password);
  loading.value = false;
  if (result.ok) {
    show(t("auth.account.done"));
    return navigateTo(localePath("/auth/sign-in"));
  }
  failure.value = newPasswordErrorKey(result);
};
const signOut = async () => {
  const result = await auth.signOut();
  if (!result.ok) return (failure.value = authErrorKey(result.code));
  await navigateTo(localePath("/auth/sign-in"));
};

definePageMeta({
  layout: "auth",
  middleware: () => {
    const auth = useAuthStore();
    if (!auth.signedIn) return abortNavigation(createError({ statusCode: 401, fatal: true }));
    // Only for replacing a temporary password.
    if (!auth.user?.mustChangePassword) return abortNavigation(createError({ statusCode: 403, fatal: true }));
  },
});

useSeoMeta({
  title: () => t("auth.change.title"),
  ogTitle: () => t("auth.change.title"),
  description: () => t("auth.change.lead"),
  ogDescription: () => t("auth.change.lead"),
});
</script>
