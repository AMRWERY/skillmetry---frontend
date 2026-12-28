<template>
  <div
    ref="box"
    class="transition duration-700"
    :class="hidden && 'translate-y-6 opacity-0'"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
const box = useTemplateRef("box");
// Visible on the server; only hidden once the browser can bring it back.
const hidden = ref(false);

const { stop } = useIntersectionObserver(box, ([entry]) => {
  hidden.value = !entry?.isIntersecting;
  if (entry?.isIntersecting) stop();
});
</script>