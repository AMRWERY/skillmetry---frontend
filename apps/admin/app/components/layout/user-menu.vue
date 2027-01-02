<template>
  <div ref="root" class="relative">
    <button
      type="button"
      class="sm-btn sm-btn-secondary rounded-full ps-1"
      :aria-expanded="open"
      :aria-label="t('userMenu.label', { name: user.name })"
      @click="open = !open"
    >
      <VAvatar :name="user.name" :src="profile.avatar" class="size-7 rounded-full text-[11px]" />
      <span class="hidden md:inline">{{ user.name }}</span>
      <Icon name="material-symbols:keyboard-arrow-down" class="sm-arrow-down hidden size-4 md:block" />
    </button>

    <div v-if="open" class="sm-card motion-slide-up absolute end-0 top-11 z-30 w-56 bg-surface-elevated p-2">
      <div class="border-b border-border px-2 pb-2">
        <p class="text-sm font-bold">{{ user.name }}</p>
        <p class="truncate text-xs text-content-secondary" dir="ltr">{{ user.email }}</p>
        <p class="text-xs font-semibold text-primary">{{ t("userMenu.role") }}</p>
      </div>
      <nuxt-link-locale to="/staff/profile" class="sm-btn mt-2 w-full justify-start hover:bg-surface-hover">
        <Icon name="material-symbols:account-circle-outline" class="size-4" />
        {{ t("nav.profile") }}
      </nuxt-link-locale>
      <nuxt-link-locale to="/staff/settings" class="sm-btn w-full justify-start hover:bg-surface-hover">
        <Icon name="material-symbols:settings-outline" class="size-4" />
        {{ t("nav.settings") }}
      </nuxt-link-locale>
      <button type="button" class="sm-btn w-full justify-start text-danger hover:bg-surface-hover" @click="signOut">
        <Icon name="material-symbols:logout" class="size-4 rtl:-scale-x-100" />
        {{ t("userMenu.signOut") }}
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const auth = useAuthStore();
const profile = useProfileStore();
const { show } = useToastStore();
// Signing out clears the account just before the page changes.
const user = computed(() => ({ name: auth.user?.name ?? "", email: auth.user?.email ?? "" }));

const open = ref(false);
const root = useTemplateRef("root");

onClickOutside(root, () => (open.value = false));
onKeyStroke("Escape", () => (open.value = false));
watch(
  () => route.path,
  () => (open.value = false),
);

const signOut = async () => {
  const result = await auth.signOut();
  if (!result.ok) return show(t(authErrorKey(result.code)));
  await navigateTo(localePath("/auth/sign-in"));
};
</script>
