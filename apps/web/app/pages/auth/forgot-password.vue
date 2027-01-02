<template>
  <section>
    <VAuthHeading
      icon="material-symbols:key-outline"
      :title="t('auth.forgot.title')"
      :lead="t('auth.forgot.lead')"
    />

    <p v-if="sent" class="mt-8 rounded-xl bg-info/15 p-4 text-sm" role="status">
      {{ t("auth.forgot.sent") }}
    </p>
    <form v-else class="mt-8 grid gap-5" novalidate @submit="onSubmit">
      <p v-if="failure" class="rounded-xl bg-danger/15 p-3 text-xs" role="alert">
        {{ t(authErrorKey(failure)) }}
      </p>
      <VEmailField v-model="email" :error="errors.email" placeholder="name@code95.com" />
      <VSubmitButton :loading="loading" :loading-label="t('busy.sending')">{{ t("auth.forgot.submit") }}</VSubmitButton>
    </form>

    <VBackLink />
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();

const auth = useAuthStore();

const sent = ref(false);
const loading = ref(false);
const failure = ref("");

const { handleSubmit, errors, defineField } = useForm<{ email: string }>({
  initialValues: { email: "" },
  validationSchema: {
    email: (value: string) => isWorkEmail(value ?? "") || t("auth.workEmailError"),
  },
});
const [email] = defineField("email");

const onSubmit = handleSubmit(async (form) => {
  loading.value = true;
  failure.value = "";
  const result = await atLeast(auth.requestReset(form.email));
  loading.value = false;
  if (result.ok) sent.value = true;
  else failure.value = result.code;
});

definePageMeta({ layout: "auth" });

useSeoMeta({
  title: () => t("auth.forgot.title"),
  ogTitle: () => t("auth.forgot.title"),
  description: () => t("auth.forgot.lead"),
  ogDescription: () => t("auth.forgot.lead"),
});
</script>
