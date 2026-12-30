<template>
  <section class="sm-card p-5">
    <avatar-picker
      :name="store.name"
      :src="store.avatar"
      @pick="setPhoto"
      @remove="removePhoto"
      @problem="problem = $event"
    />
    <p
      v-if="problem"
      class="mt-3 text-center text-xs text-danger"
      role="alert"
    >
      {{ t(`profile.photo.${problem}`) }}
    </p>
    <p class="mt-2 break-all text-center text-sm text-content-secondary" dir="ltr">
      {{ store.email }}
    </p>

    <form class="mt-5 flex flex-wrap items-end gap-2" @submit.prevent="save">
      <label class="grid min-w-0 flex-1 basis-56 gap-1.5 text-xs font-semibold">
        {{ t("profile.name") }}
        <input
          v-model="name"
          class="sm-input"
          dir="auto"
          autocomplete="name"
          maxlength="60"
          :aria-invalid="invalid"
        />
      </label>
      <button type="submit" class="sm-btn sm-btn-primary min-h-11">
        {{ t("common.save") }}
      </button>
    </form>
    <p v-if="invalid" class="mt-2 text-xs text-danger" role="alert">
      {{ t("profile.nameError") }}
    </p>
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useProfileStore();
const { show } = useToastStore();

const name = ref(store.name);
// The saved name arrives after mount, and reset changes it from outside.
watch(
  () => store.name,
  (value) => (name.value = value),
);

const invalid = ref(false);
const save = async () => {
  const result = await store.setName(name.value);
  invalid.value = !result.ok && result.code === "VALIDATION";
  if (!invalid.value) show(t(result.ok ? "profile.saved" : authErrorKey(result.code)));
};

const problem = ref<"type" | "size" | "read" | null>(null);

const setPhoto = (dataUrl: string) => {
  problem.value = null;
  store.setAvatar(dataUrl);
  show(t("profile.photo.updated"));
};
const removePhoto = () => {
  problem.value = null;
  store.setAvatar("");
  show(t("profile.photo.removed"));
};
</script>
