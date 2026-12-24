<template>
  <div />
</template>

<script lang="ts" setup>
const localePath = useLocalePath();

await navigateTo(localePath("/staff"), { replace: true });
</script>