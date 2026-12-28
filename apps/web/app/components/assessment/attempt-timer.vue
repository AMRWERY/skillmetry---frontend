<template>
  <p
    class="flex items-center gap-1.5 text-sm font-bold"
    :class="remaining <= 60 && 'text-danger'"
    role="timer"
  >
    <Icon name="material-symbols:timer-outline" class="size-5" />
    <span class="sm-num">{{ clock }}</span>
    <span class="sr-only">{{ t("runner.timeLeft") }}</span>
  </p>
</template>

<script lang="ts" setup>
const { t } = useI18n();

const props = defineProps<{ endsAt: number }>();

const emit = defineEmits<{ expired: [] }>();

const now = ref(Date.now());

useIntervalFn(() => (now.value = Date.now()), 1000);

const remaining = computed(() =>
  Math.max(0, Math.ceil((props.endsAt - now.value) / 1000)),
);

const clock = computed(
  () =>
    `${Math.floor(remaining.value / 60)}:${String(remaining.value % 60).padStart(2, "0")}`,
);

watch(remaining, (value) => value === 0 && emit("expired"), {
  immediate: true,
});
</script>