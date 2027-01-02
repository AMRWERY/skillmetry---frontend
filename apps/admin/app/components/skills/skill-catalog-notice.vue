<template>
  <p v-if="store.failure" class="rounded-xl bg-danger/15 p-3 text-sm" role="alert">
    {{ t("skills.loadFailed") }} {{ t(authErrorKey(store.failure)) }}
  </p>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useSkillStore();

// Every page that shows skill names includes this, so the catalog is loaded there.
onMounted(store.load);
</script>
