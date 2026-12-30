<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('users.title')" :subtitle="t('users.subtitle')">
      <button type="button" class="sm-btn sm-btn-primary" @click="inviting = true">
        <Icon name="material-symbols:person-add-outline" class="size-4" />
        {{ t("users.invite") }}
      </button>
    </page-heading>

    <div class="sm-card flex flex-wrap items-center gap-3 p-4">
      <VSelect v-model="role" :label="t('users.columns.role')" :options="roleOptions" />
      <VSelect v-model="status" :label="t('users.columns.status')" :options="statusOptions" />
      <search-field v-model="search" :label="t('users.search')" class="sm:ms-auto" />
    </div>

    <VDataTable :columns="columns" :rows="rows" :empty="t('users.empty')">
      <template #name="{ row }"><bdi class="font-semibold">{{ row.name }}</bdi></template>
      <template #email="{ row }"><bdi class="break-all">{{ row.email }}</bdi></template>
      <template #role="{ row }">
        <select :value="row.role" class="sm-input" :aria-label="t('users.roleFor', { name: row.name })" @change="changeRole(row.id, $event)">
          <option v-for="value in roles" :key="value" :value="value">{{ t(`users.roles.${value}`) }}</option>
        </select>
      </template>
      <template #status="{ row }">
        <VBadge :tone="row.status === 'active' ? 'success' : 'neutral'">{{ t(`users.status.${row.status}`) }}</VBadge>
      </template>
      <template #lastSignIn="{ row }">{{ row.lastSignIn ? formatDate(row.lastSignIn, locale) : "—" }}</template>
      <template #invite="{ row }">
        <VBadge :tone="tones[row.invite]">{{ t(`users.inviteState.${row.invite}`) }}</VBadge>
      </template>
      <template #actions="{ row }">
        <div class="flex flex-wrap justify-end gap-1">
          <button v-if="row.invite !== 'accepted'" type="button" class="sm-btn sm-btn-secondary min-h-7" @click="resend(row.id)">
            {{ t("users.resend") }}
          </button>
          <button v-if="row.status === 'active'" type="button" class="sm-btn sm-btn-secondary min-h-7" @click="askDeactivate(row)">
            {{ t("users.deactivate") }}
          </button>
          <button v-else type="button" class="sm-btn sm-btn-secondary min-h-7" @click="store.setStatus(row.id, 'active')">
            {{ t("users.reactivate") }}
          </button>
        </div>
      </template>
    </VDataTable>

    <role-permissions />
    <invite-dialog v-model="inviting" />

    <VDialog v-model="confirming" :title="t('users.deactivate')">
      <p>{{ t("users.confirmDeactivate", { name: target?.name ?? "" }) }}</p>
      <template #actions>
        <button type="button" class="sm-btn sm-btn-secondary" @click="confirming = false">{{ t("common.cancel") }}</button>
        <button type="button" class="sm-btn sm-btn-secondary text-danger" @click="deactivate">{{ t("users.deactivate") }}</button>
      </template>
    </VDialog>
  </div>
</template>

<script lang="ts" setup>
import type { InviteState, StaffUser, UserRole } from "@skillmetry/core/types/admin";
import type { Tone } from "@skillmetry/ui/types/proficiency";

const { t, locale } = useI18n();
const store = useUserStore();
const { show } = useToastStore();

const roles: UserRole[] = ["admin", "evaluator", "trainee"];
const tones: Record<InviteState, Tone> = { accepted: "success", pending: "warning", expired: "danger" };

const role = ref("all");
const status = ref("all");
const search = ref("");

const all = computed(() => ({ value: "all", label: t("common.all") }));
const roleOptions = computed(() => [all.value, ...roles.map((value) => ({ value, label: t(`users.roles.${value}`) }))]);
const statusOptions = computed(() => [
  all.value,
  ...["active", "deactivated"].map((value) => ({ value, label: t(`users.status.${value}`) })),
]);

const columns = computed(() =>
  ["name", "email", "role", "status", "lastSignIn", "invite", "actions"].map((key) => ({
    key,
    label: t(`users.columns.${key}`),
  })),
);

const rows = computed(() => {
  const term = search.value.trim().toLowerCase();
  return store.users.filter(
    (user) =>
      (role.value === "all" || user.role === role.value) &&
      (status.value === "all" || user.status === status.value) &&
      `${user.name} ${user.email}`.toLowerCase().includes(term),
  );
});

const changeRole = (id: string, event: Event) => {
  const select = event.target as HTMLSelectElement;
  const refusal = store.changeRole(id, select.value as UserRole);
  if (!refusal) return show(t("common.saved"));
  // The store refused, so put the select back.
  select.value = store.users.find((user) => user.id === id)!.role;
  show(t(`users.refused.${refusal}`));
};

const inviting = ref(false);
const confirming = ref(false);
const target = ref<StaffUser>();

const askDeactivate = (user: StaffUser) => {
  target.value = user;
  confirming.value = true;
};
const deactivate = () => {
  const refusal = store.setStatus(target.value!.id, "deactivated");
  confirming.value = false;
  show(refusal ? t(`users.refused.${refusal}`) : t("common.saved"));
};
const resend = (id: string) => {
  if (store.resendInvite(id)) show(t("users.invited"));
};

definePageMeta({ layout: "staff", crumbs: ["nav.users"] });

useSeoMeta({
  title: () => t("users.title"),
  ogTitle: () => t("users.title"),
  description: () => t("users.subtitle"),
  ogDescription: () => t("users.subtitle"),
});
</script>
