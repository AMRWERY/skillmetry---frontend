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
      <VEmailField v-model="email" :error="errors.email" />
      <VSubmitButton>{{ t("auth.forgot.submit") }}</VSubmitButton>
    </form>

    <VBackLink />
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();

const sent = ref(false);

const { handleSubmit, errors, defineField } = useForm<{ email: string }>({
  initialValues: { email: "" },
  validationSchema: {
    email: (value: string) => isEmail(value ?? "") || t("auth.emailError"),
  },
});
const [email] = defineField("email");

const onSubmit = handleSubmit(() => {
  sent.value = true;
});

definePageMeta({ layout: "auth" });

useSeoMeta({
  title: () => t("auth.forgot.title"),
  ogTitle: () => t("auth.forgot.title"),
  description: () => t("auth.forgot.lead"),
  ogDescription: () => t("auth.forgot.lead"),
});
</script>
