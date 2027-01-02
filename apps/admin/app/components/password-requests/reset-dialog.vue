<template>
  <VDialog v-model="open" :title="t('passwordRequests.reset')">
    <form id="reset-password" class="grid gap-4" novalidate @submit.prevent="save">
      <p>{{ t("passwordRequests.resetBody", { email: request?.email ?? "" }) }}</p>
      <VPasswordField
        v-model="password"
        :label="t('passwordRequests.temporary')"
        autocomplete="new-password"
        :error="error ? t(error) : ''"
      />
      <p class="rounded-xl bg-warning/15 p-3 text-xs">{{ t("passwordRequests.warning") }}</p>
    </form>
    <template #actions>
      <button type="button" class="sm-btn sm-btn-secondary" @click="open = false">{{ t("common.cancel") }}</button>
      <button type="submit" form="reset-password" class="sm-btn sm-btn-primary" :disabled="saving"><VLoadingSpinner v-if="saving" />
        {{ saving ? t("busy.settingPassword") : t("passwordRequests.set") }}
      </button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
import type { PasswordRequest } from "~/types/auth/password-request";

const props = defineProps<{ request?: PasswordRequest }>();
const open = defineModel<boolean>({ required: true });

const { t } = useI18n();
const store = usePasswordRequestStore();
const { show } = useToastStore();

const password = ref("");
const error = ref("");
const saving = ref(false);

watch(open, () => {
  password.value = "";
  error.value = "";
});

const save = async () => {
  if (!props.request) return;
  if (!isPassword(password.value)) return (error.value = "auth.passwordError");
  saving.value = true;
  const result = await atLeast(store.reset(props.request.id, password.value));
  saving.value = false;
  if (result.ok) {
    open.value = false;
    return show(t("passwordRequests.done"));
  }
  if (result.code === "NOT_FOUND") {
    open.value = false;
    return show(t("passwordRequests.handled"));
  }
  error.value = result.fieldErrors?.password ? "auth.passwordTooLong" : authErrorKey(result.code);
};
</script>
