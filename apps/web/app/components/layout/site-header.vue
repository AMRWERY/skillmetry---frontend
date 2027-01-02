<template>
  <header
    class="sticky top-0 z-40 border-b border-border bg-sidebar/85 backdrop-blur"
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
      <site-logo />

      <nav
        class="hidden flex-1 justify-center gap-1 md:flex"
        :aria-label="t('shell.mainNav')"
      >
        <nuxt-link-locale
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          :class="linkClass"
          :exact-active-class="activeClass"
        >
          {{ t(link.label) }}
        </nuxt-link-locale>
      </nav>

      <div class="ms-auto flex items-center gap-2 md:ms-0">
        <VToggleLocale />

        <VToggleTheme />

        <nuxt-link-locale
          v-if="auth.signedIn"
          to="/profile"
          class="rounded-full"
          :aria-label="t('nav.profile')"
        >
          <VAvatar
            :name="profile.name"
            :src="profile.avatar"
            class="size-9 rounded-full border border-border-strong text-xs pointer-coarse:size-11"
          />
        </nuxt-link-locale>
        <nuxt-link-locale
          v-else
          to="/auth/sign-in"
          class="sm-btn sm-btn-primary whitespace-nowrap"
          >{{ t("nav.signIn") }}</nuxt-link-locale
        >
        <button
          type="button"
          class="sm-btn sm-btn-secondary min-w-9 px-2 md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          :aria-label="open ? t('shell.closeMenu') : t('shell.openMenu')"
          @click="open = !open"
        >
          <Icon
            :name="open ? 'material-symbols:close' : 'material-symbols:menu'"
            class="size-5"
          />
        </button>
      </div>
    </div>

    <Transition name="sm-reveal">
      <nav
        v-if="open"
        id="mobile-nav"
        class="grid gap-1 border-t border-border px-4 py-3 md:hidden"
        :aria-label="t('shell.mainNav')"
      >
        <nuxt-link-locale
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          :class="linkClass"
          :exact-active-class="activeClass"
        >
          {{ t(link.label) }}
        </nuxt-link-locale>
      </nav>
    </Transition>
  </header>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const route = useRoute();
const auth = useAuthStore();
const profile = useProfileStore();
const open = ref(false);

const links = computed(() =>
  auth.signedIn
    ? [
        { to: "/home", label: "nav.home" },
        { to: "/assessments", label: "nav.assessments" },
        { to: "/courses", label: "nav.courses" },
        { to: "/results", label: "nav.results" },
        { to: "/roadmap", label: "nav.roadmap" },
      ]
    : [
        { to: { path: "/", hash: "#how" }, label: "nav.how" },
        { to: { path: "/", hash: "#measure" }, label: "nav.measure" },
        { to: { path: "/", hash: "#fairness" }, label: "nav.fairness" },
      ],
);

const activeClass = computed(() =>
  auth.signedIn ? "bg-primary-soft text-on-primary-soft!" : "",
);

watch(
  () => route.fullPath,
  () => (open.value = false),
);

onKeyStroke("Escape", () => (open.value = false));

const linkClass =
  "motion-color rounded-lg px-3 py-2 text-xs font-semibold text-content-secondary hover:text-content";
</script>