<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('passwordRequests.title')" :subtitle="t('passwordRequests.subtitle')">
      <VRefreshButton :refresh="reload" />
    </page-heading>

    <p v-if="store.failure" class="rounded-xl bg-danger/15 p-3 text-sm" role="alert">
      {{ t(authErrorKey(store.failure)) }}
    </p>
    <VSkeletonTable v-else-if="pending" :columns="4" :rows="3" />
    <VDataTable v-else :columns="columns" :rows="store.requests" :empty="t('passwordRequests.empty')">
      <template #name="{ row }"><bdi class="font-semibold">{{ row.name }}</bdi></template>
      <template #email="{ row }"><bdi class="break-all">{{ row.email }}</bdi></template>
      <template #requested="{ row }">{{ formatDate(row.createdAt.slice(0, 10), locale) }}</template>
      <template #actions="{ row }">
        <div class="flex flex-wrap justify-end gap-1">
          <button type="button" class="sm-btn sm-btn-primary min-h-7" @click="ask(row, 'reset')">
            {{ t("passwordRequests.reset") }}
          </button>
          <button type="button" class="sm-btn sm-btn-secondary min-h-7" @click="ask(row, 'dismiss')">
            {{ t("passwordRequests.dismiss") }}
          </button>
        </div>
      </template>
    </VDataTable>

    <reset-dialog v-model="resetting" :request="target" />

    <VDialog v-model="dismissing" :title="t('passwordRequests.dismiss')">
      <p>{{ t("passwordRequests.confirmDismiss", { email: target?.email ?? "" }) }}</p>
      <template #actions>
        <button type="button" class="sm-btn sm-btn-secondary" @click="dismissing = false">{{ t("common.cancel") }}</button>
        <button type="button" class="sm-btn sm-btn-secondary text-danger" @click="run('dismiss', dismiss)" :disabled="!!busy"><VLoadingSpinner v-if="busy" />
          {{ busy ? t("busy.dismissing") : t("passwordRequests.dismiss") }}
        </button>
      </template>
    </VDialog>
  </div>
</template>

<script lang="ts" setup>
import type { PasswordRequest } from "~/types/auth/password-request";

const { t, locale } = useI18n();
const store = usePasswordRequestStore();
const { busy, run } = useBusy();
const { show } = useToastStore();

const columns = computed(() =>
  ["name", "email", "requested", "actions"].map((key) => ({ key, label: t(`passwordRequests.columns.${key}`) })),
);

const target = ref<PasswordRequest>();
const resetting = ref(false);
const dismissing = ref(false);

const ask = (request: PasswordRequest, action: "reset" | "dismiss") => {
  target.value = request;
  if (action === "reset") resetting.value = true;
  else dismissing.value = true;
};
const dismiss = async () => {
  const result = await store.dismiss(target.value!.id);
  dismissing.value = false;
  if (result.ok) return show(t("passwordRequests.dismissed"));
  show(t(result.code === "NOT_FOUND" ? "passwordRequests.handled" : authErrorKey(result.code)));
};

const { pending, reload } = useLoad(store.load);

definePageMeta({ layout: "staff", crumbs: ["nav.passwordRequests"] });

useSeoMeta({
  title: () => t("passwordRequests.title"),
  ogTitle: () => t("passwordRequests.title"),
  description: () => t("passwordRequests.subtitle"),
  ogDescription: () => t("passwordRequests.subtitle"),
});
</script>
