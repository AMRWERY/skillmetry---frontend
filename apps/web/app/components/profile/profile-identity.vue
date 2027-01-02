<template>
  <section class="sm-card overflow-hidden">
    <!-- A brand banner, the same in both themes; the photo sits across its edge. -->
    <div class="relative h-28 bg-[#0d1024]" aria-hidden="true">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(118,103,247,0.75),transparent_60%),radial-gradient(circle_at_90%_100%,rgba(66,214,232,0.55),transparent_55%)]" />
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:28px_28px]" />
    </div>

    <div class="relative -mt-12 grid justify-items-center gap-2 px-5 pb-6 text-center">
      <avatar-picker
        :name="store.name"
        :src="store.avatar"
        @pick="setPhoto"
        @remove="removePhoto"
        @problem="problem = $event"
      />
      <p v-if="problem" class="text-xs text-danger" role="alert">{{ t(`profile.photo.${problem}`) }}</p>
      <div class="mt-2 min-w-0 max-w-full">
        <h2 class="truncate text-lg font-bold" dir="auto">{{ store.name }}</h2>
        <p class="break-all text-xs text-content-secondary" dir="ltr">{{ store.email }}</p>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useProfileStore();
const { show } = useToastStore();

const problem = ref<"type" | "size" | "read" | null>(null);

const save = async (dataUrl: string, done: string) => {
  problem.value = null;
  const result = await store.setAvatar(dataUrl);
  show(t(result.ok ? done : authErrorKey(result.code)));
};
const setPhoto = (dataUrl: string) => save(dataUrl, "profile.photo.updated");
const removePhoto = () => save("", "profile.photo.removed");
</script>
