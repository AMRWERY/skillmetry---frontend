<template>
  <div class="flex min-h-screen">
    <aside
      class="sticky top-0 hidden h-screen shrink-0 transition-[width] duration-(--motion-slow) ease-(--ease-standard) lg:block"
      :class="sidebar.collapsed ? 'w-[76px]' : 'w-[248px]'"
    >
      <app-sidebar :collapsed="sidebar.collapsed" @toggle="sidebar.toggle" />
    </aside>

    <Transition name="sm-drawer">
      <div v-if="menuOpen" class="fixed inset-0 z-40 flex lg:hidden">
        <app-sidebar
          :collapsed="false"
          class="sm-drawer-panel relative z-10 w-[248px]"
        />
        <button
          type="button"
          class="sm-drawer-backdrop absolute inset-0 bg-black/50"
          :aria-label="t('shell.closeMenu')"
          @click="menuOpen = false"
        />
      </div>
    </Transition>

    <div class="min-w-0 flex-1">
      <app-topbar @open-menu="menuOpen = true" />
      <main class="motion-page-enter mx-auto max-w-[1440px] p-4 md:p-6">
        <slot />
      </main>
    </div>
    <VToast />
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const route = useRoute();

const sidebar = useSidebarStore();

const menuOpen = ref(false);

watch(
  () => route.path,
  () => (menuOpen.value = false),
);

onKeyStroke("Escape", () => (menuOpen.value = false));
</script>