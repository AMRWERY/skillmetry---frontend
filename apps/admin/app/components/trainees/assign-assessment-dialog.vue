<template>
  <VDialog v-model="open" class="w-[min(92vw,28rem)]!" :title="t('profile.assign')">
    <div class="space-y-3 p-1">
      <label class="grid gap-1 text-xs font-semibold text-content">
        {{ t("assignment.assessment") }}
        <select v-model="assessmentId" class="sm-input">
          <option v-for="item in choices" :key="item.id" :value="item.id">{{ item.name }}</option>
        </select>
      </label>
      <label class="grid gap-1 text-xs font-semibold text-content">
        {{ t("assign.due") }}
        <input v-model="dueOn" type="date" :min="todayIso()" class="sm-input" />
      </label>
      <p v-if="message" class="text-xs text-danger" role="alert">{{ t(message) }}</p>
    </div>
    <template #actions>
      <button type="button" class="sm-btn sm-btn-secondary" :disabled="saving" @click="open = false">
        {{ t("common.cancel") }}
      </button>
      <button type="button" class="sm-btn sm-btn-primary" :disabled="saving" @click="submit">
        {{ t("assign.submit") }}
      </button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const assessments = useAssessmentStore();
const candidates = useCandidateStore();
const { show } = useToastStore();

const props = defineProps<{ candidateId: string }>();
const open = defineModel<boolean>({ required: true });

const assessmentId = ref("");
const dueOn = ref("");
const message = ref("");
const saving = ref(false);

/** Published assessments the candidate does not have yet, under their published name. */
const choices = computed(() => {
  const given = new Set(candidates.assignments.map((item) => item.assessmentId));
  return assessments.docs.flatMap((doc) => {
    const version = doc.versions.findLast((item) => item.publishedOn);
    return version && !given.has(doc.id) ? [{ id: doc.id, name: version.content.name }] : [];
  });
});

watch(open, async (value) => {
  if (!value) return;
  dueOn.value = "";
  message.value = "";
  await assessments.load();
  assessmentId.value = choices.value[0]?.id ?? "";
});

const submit = async () => {
  if (!assessmentId.value || !isTodayOrLater(dueOn.value, todayIso())) {
    message.value = "assignment.invalid";
    return;
  }
  saving.value = true;
  const result = await candidates.assign(props.candidateId, assessmentId.value, dueOn.value);
  saving.value = false;
  if (!result.ok) {
    message.value = result.code === "ALREADY_ASSIGNED" ? "assignment.duplicate" : authErrorKey(result.code);
    return;
  }
  open.value = false;
  show(t("assignment.done"));
};
</script>
