<template>
  <header
    class="flex h-16 items-center gap-2 border-b border-border bg-sidebar px-4 lg:px-6"
  >
    <button
      type="button"
      :class="iconButton"
      class="lg:hidden"
      :aria-label="t('shell.openMenu')"
      @click="$emit('openMenu')"
    >
      <Icon name="material-symbols:menu" class="size-5" />
    </button>

    <nav class="min-w-0 flex-1" :aria-label="t('shell.breadcrumb')">
      <ol
        class="flex min-w-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-content-secondary"
      >
        <li class="hidden sm:block">{{ t("app.name") }}</li>
        <li
          v-for="(crumb, index) in crumbs"
          :key="crumb"
          class="flex items-center gap-1.5"
          :class="index === crumbs.length - 1 && 'min-w-0'"
        >
          <Icon
            name="material-symbols:chevron-right"
            class="hidden size-4 rtl:-scale-x-100 sm:block"
          />
          <span
            :class="{
              'truncate text-sm font-bold text-content': index === crumbs.length - 1,
              'hidden sm:inline': index < crumbs.length - 1,
            }"
            :aria-current="index === crumbs.length - 1 ? 'page' : undefined"
          >
            {{ crumb }}
          </span>
        </li>
      </ol>
    </nav>

    <label
      class="hidden h-9 w-80 items-center gap-2 rounded-lg border border-border bg-canvas px-3 xl:flex"
    >
      <Icon
        name="material-symbols:search"
        class="size-4 text-content-secondary"
      />
      <span class="sr-only">{{ t("shell.search") }}</span>
      <input
        type="search"
        class="w-full bg-transparent text-xs"
        :placeholder="t('shell.search')"
      />
    </label>

    <VToggleLocale />

    <VToggleTheme />

    <button
      type="button"
      class="sm-btn sm-btn-secondary rounded-full ps-1"
      @click="notBuilt"
    >
      <span
        class="grid size-7 place-items-center rounded-full bg-primary-soft text-[11px] text-on-primary-soft"
        >LM</span
      >
      <span class="hidden md:inline">Layla Mansour</span>
      <Icon
        name="material-symbols:keyboard-arrow-down"
        class="sm-arrow-down hidden size-4 md:block"
      />
    </button>
  </header>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const route = useRoute();

const { notBuilt } = useToastStore();

defineEmits<{ openMenu: [] }>();

const crumbs = computed(() => {
  const trail = (route.meta.crumbs ?? []).map((key) => t(key, route.params));
  return route.meta.crumbTitle ? [...trail, route.meta.crumbTitle] : trail;
});

const iconButton = "sm-btn sm-btn-secondary min-w-9 px-2";
</script>