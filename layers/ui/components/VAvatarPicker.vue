<template>
  <div class="flex flex-col items-center gap-2.5 text-center">
    <!-- The picture itself is the button: tap it, or the camera badge, to choose a file. -->
    <div class="relative size-24">
      <button
        type="button"
        class="group/avatar relative size-24 cursor-pointer rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 motion-reduce:transform-none"
        :aria-label="t('profile.photo.change')"
        @click="input?.click()"
      >
        <VAvatar
          :name="name"
          :src="src"
          class="size-24 rounded-full border-3 border-canvas text-2xl ring-2 ring-primary"
        />
        <span
          class="absolute end-0 bottom-0 grid size-8 place-items-center rounded-full border-3 border-canvas bg-primary text-on-primary transition-colors group-hover/avatar:bg-primary-hover"
          aria-hidden="true"
        >
          <Icon name="material-symbols:photo-camera-outline" class="size-4" />
        </span>
      </button>
      <!-- A sibling of the picture button, since a button cannot sit inside another. -->
      <button
        v-if="src"
        type="button"
        class="absolute end-0 top-0 z-10 grid size-7 cursor-pointer place-items-center rounded-full border border-info/40 bg-surface-elevated text-info shadow-md transition-colors hover:bg-info hover:text-on-primary active:scale-90"
        :aria-label="t('profile.photo.remove')"
        :title="t('profile.photo.remove')"
        @click="$emit('remove')"
      >
        <Icon name="material-symbols:close" class="size-4" />
      </button>
    </div>

    <div>
      <button
        type="button"
        class="cursor-pointer rounded-lg px-2 py-1 text-sm font-semibold text-primary"
        @click="input?.click()"
      >
        {{ t("profile.photo.change") }}
      </button>
      <p class="text-xs text-content-secondary">
        {{ t("profile.photo.formats") }}
      </p>
    </div>

    <input
      ref="input"
      type="file"
      class="sr-only"
      tabindex="-1"
      accept="image/png,image/jpeg,image/webp"
      :aria-label="t('profile.photo.change')"
      @change="onChange"
    />
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();

defineProps<{ name: string; src: string }>();

const emit = defineEmits<{
  pick: [dataUrl: string];
  problem: [key: "type" | "size" | "read"];
  remove: [];
}>();

const input = useTemplateRef("input");

const onChange = async () => {
  const file = input.value?.files?.[0];
  if (!file) return;
  const problem = avatarProblem(file.type, file.size);
  if (problem) emit("problem", problem);
  else {
    try {
      emit("pick", await fileToAvatar(file));
    } catch {
      emit("problem", "read");
    }
  }
  // Lets the same file be chosen again.
  if (input.value) input.value.value = "";
};
</script>
