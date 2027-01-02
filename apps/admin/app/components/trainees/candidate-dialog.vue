<template>
  <VDialog v-model="open" class="w-[min(92vw,32rem)]!" :title="t('profile.editTitle')">
    <div class="space-y-3 p-1">
      <label class="grid gap-1 text-xs font-semibold text-content">
        {{ t("trainees.filters.cohort") }}
        <input v-model="cohort" class="sm-input" maxlength="40" dir="auto" />
      </label>
      <label class="grid gap-1 text-xs font-semibold text-content">
        {{ t("profile.note.title") }}
        <textarea v-model="note" class="sm-input" rows="4" maxlength="2000" dir="auto" />
      </label>
      <p class="text-xs text-content-secondary">{{ t("profile.note.staffOnly") }}</p>
    </div>
    <template #actions>
      <button type="button" class="sm-btn sm-btn-secondary" :disabled="saving" @click="open = false">
        {{ t("common.cancel") }}
      </button>
      <button type="button" class="sm-btn sm-btn-primary" :disabled="saving" @click="submit"><VLoadingSpinner v-if="saving" />
        {{ saving ? t("busy.saving") : t("common.save") }}
      </button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
import type { CandidateDetail } from "~/types/candidates/candidate";

const { t } = useI18n();
const store = useCandidateStore();
const { show } = useToastStore();

const props = defineProps<{ candidate: CandidateDetail }>();
const open = defineModel<boolean>({ required: true });

const cohort = ref("");
const note = ref("");
const saving = ref(false);

watch(open, (value) => {
  if (!value) return;
  cohort.value = props.candidate.cohort;
  note.value = props.candidate.note?.body ?? "";
});

const submit = async () => {
  saving.value = true;
  // An unchanged note keeps its date.
  const changes = {
    cohort: cohort.value,
    ...(note.value.trim() === (props.candidate.note?.body ?? "") ? {} : { note: note.value }),
  };
  const result = await atLeast(store.save(props.candidate.id, changes));
  saving.value = false;
  if (!result.ok) return show(t(authErrorKey(result.code)));
  open.value = false;
  show(t("profile.saved"));
};
</script>
