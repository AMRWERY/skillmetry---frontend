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
    <VNewPasswordForm class="mt-8" :submit-label="t('auth.change.submit')" @done="save" />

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

const failure = ref("");

const save = async (password: string) => {
  failure.value = "";
  const result = await auth.changePassword(password);
  if (result.ok) return navigateTo(localePath("/home"));
  // The only password the browser accepts and the server refuses is the temporary one.
  failure.value = result.code === "VALIDATION" ? "auth.change.same" : authErrorKey(result.code);
};
const signOut = async () => {
  await auth.signOut();
  await navigateTo(localePath("/sign-in"));
};

definePageMeta({
  layout: "auth",
  middleware: () => {
    const localePath = useLocalePath();
    const auth = useAuthStore();
    if (!auth.signedIn) return navigateTo(localePath("/sign-in"));
    if (!auth.user?.mustChangePassword) return navigateTo(localePath("/home"));
  },
});

useSeoMeta({
  title: () => t("auth.change.title"),
  ogTitle: () => t("auth.change.title"),
  description: () => t("auth.change.lead"),
  ogDescription: () => t("auth.change.lead"),
});
</script>
