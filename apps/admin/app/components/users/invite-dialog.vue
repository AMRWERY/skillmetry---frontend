<template>
  <VDialog v-model="open" :title="t('users.invite')">
    <form id="invite-form" class="grid gap-3" novalidate @submit.prevent="submit">
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("users.form.name") }}
        <input v-model="name" class="sm-input" dir="auto" maxlength="80" />
      </label>
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("users.form.email") }}
        <input v-model="email" type="email" class="sm-input" dir="ltr" />
      </label>
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("users.columns.role") }}
        <select v-model="role" class="sm-input">
          <option v-for="value in roles" :key="value" :value="value">{{ t(`users.roles.${value}`) }}</option>
        </select>
      </label>
      <p class="text-xs">{{ t("users.noEmail") }}</p>
      <issue-list :messages="issues.map((issue) => t(`users.issues.${issue}`))" />
    </form>
    <template #actions>
      <button type="button" class="sm-btn sm-btn-secondary" @click="open = false">{{ t("common.cancel") }}</button>
      <button type="submit" form="invite-form" class="sm-btn sm-btn-primary">{{ t("users.send") }}</button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
import type { InviteIssue, UserRole } from "@skillmetry/core/types/admin";

const { t } = useI18n();
const store = useUserStore();
const { show } = useToastStore();

const open = defineModel<boolean>({ required: true });

const roles: UserRole[] = ["admin", "evaluator", "trainee"];
const name = ref("");
const email = ref("");
const role = ref<UserRole>("trainee");
const issues = ref<InviteIssue[]>([]);

watch(open, (value) => {
  if (!value) return;
  name.value = "";
  email.value = "";
  role.value = "trainee";
  issues.value = [];
});

const submit = () => {
  const input = { name: name.value, email: email.value, role: role.value };
  issues.value = inviteIssues(input, store.users);
  if (issues.value.length || !store.invite(input)) return;
  open.value = false;
  show(t("users.invited"));
};
</script>
