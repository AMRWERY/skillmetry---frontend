<template>
  <section class="sm-card p-5">
    <h2 class="text-sm font-bold">{{ t("profile.account") }}</h2>
    <form class="mt-4 flex flex-wrap items-end gap-3" @submit.prevent="run('save', save)">
      <label class="grid min-w-0 flex-1 basis-56 gap-1.5 text-xs font-semibold">
        {{ t("profile.name") }}
        <input
          v-model="name"
          class="sm-input min-h-11"
          dir="auto"
          autocomplete="name"
          maxlength="60"
          :aria-invalid="invalid"
        />
      </label>
      <button type="submit" class="sm-btn sm-btn-primary min-h-11 px-5" :disabled="!!busy"><VLoadingSpinner v-if="busy" />{{ busy ? t("busy.saving") : t("common.save") }}</button>
    </form>
    <p v-if="invalid" class="mt-2 text-xs text-danger" role="alert">{{ t("profile.nameError") }}</p>
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useProfileStore();
const { show } = useToastStore();
const { busy, run } = useBusy();

const name = ref(store.name);
// The saved name arrives after mount.
watch(
  () => store.name,
  (value) => (name.value = value),
);

const invalid = ref(false);

const save = async () => {
  const result = await atLeast(store.setName(name.value));
  invalid.value = !result.ok && result.code === "VALIDATION";
  if (!invalid.value) show(t(result.ok ? "profile.saved" : authErrorKey(result.code)));
};
</script>
