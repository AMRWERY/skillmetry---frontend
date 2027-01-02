<template>
  <section>
    <VAuthHeading
      icon="material-symbols:person-add-outline"
      :title="t('auth.register.title')"
      :lead="t('auth.register.lead')"
    />

    <form class="mt-8 grid gap-5" novalidate @submit="onSubmit">
      <p v-if="failure" class="rounded-xl bg-danger/15 p-3 text-xs" role="alert">
        {{ t(authErrorKey(failure)) }}
      </p>
      <label class="grid gap-1.5 text-xs font-semibold">
        {{ t("auth.register.name") }}
        <input
          v-model="name"
          class="sm-input min-h-12"
          dir="auto"
          autocomplete="name"
          maxlength="60"
          :aria-invalid="!!errors.name"
        />
        <span v-if="errors.name" class="text-danger" role="alert">{{ errors.name }}</span>
      </label>
      <VEmailField v-model="email" :error="errors.email" placeholder="name@code95.com" />
      <VPasswordField
        v-model="password"
        :label="t('auth.password')"
        autocomplete="new-password"
        :error="errors.password"
      />
      <VPasswordField
        v-model="confirm"
        :label="t('auth.confirmPassword')"
        autocomplete="new-password"
        :error="errors.confirm"
      />
      <VSubmitButton :loading="loading" :loading-label="t('busy.creatingAccount')">{{ t("auth.register.submit") }}</VSubmitButton>
    </form>

    <p class="mt-6 text-center text-xs text-content-muted">
      {{ t("auth.register.haveAccount") }}
      <nuxt-link-locale to="/auth/sign-in" class="font-semibold text-primary">
        {{ t("auth.signIn.submit") }}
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

const { handleSubmit, errors, defineField, values, setFieldError } = useForm<{
  name: string;
  email: string;
  password: string;
  confirm: string;
}>({
  initialValues: { name: "", email: "", password: "", confirm: "" },
  validationSchema: {
    name: (value: string) => isValidName(value ?? "") || t("profile.nameError"),
    email: (value: string) => isWorkEmail(value ?? "") || t("auth.workEmailError"),
    password: (value: string) => isPassword(value ?? "") || t("auth.passwordError"),
    confirm: (value: string) => value === values.password || t("auth.confirmError"),
  },
});
const [name] = defineField("name");
const [email] = defineField("email");
const [password] = defineField("password");
const [confirm] = defineField("confirm");

const onSubmit = handleSubmit(async (form) => {
  loading.value = true;
  failure.value = "";
  const result = await atLeast(auth.register(form.name, form.email, form.password));
  loading.value = false;
  if (result.ok) return navigateTo(localePath("/home"));
  // The one rule the browser cannot check: the password's size in bytes.
  if (result.fieldErrors?.password) setFieldError("password", t("auth.passwordTooLong"));
  else failure.value = result.code;
});

definePageMeta({
  layout: "auth",
  middleware: () => {
    if (useAuthStore().signedIn) return navigateTo(useLocalePath()("/home"));
  },
});

useSeoMeta({
  title: () => t("auth.register.title"),
  ogTitle: () => t("auth.register.title"),
  description: () => t("auth.register.lead"),
  ogDescription: () => t("auth.register.lead"),
});
</script>
