<template>
  <VErrorPage :status="error.statusCode">
    <button v-if="error.statusCode === 401" type="button" class="sm-btn sm-btn-primary min-h-11 px-5 text-sm" @click="leave('/auth/sign-in')">
      {{ t("errorPage.signIn") }}
    </button>
    <button type="button" class="sm-btn sm-btn-secondary min-h-11 px-5 text-sm" @click="leave(auth.signedIn ? '/home' : '/')">
      {{ t("errorPage.home") }}
    </button>
  </VErrorPage>
</template>

<script lang="ts" setup>
import type { NuxtError } from "#app";

const { t } = useI18n();
const localePath = useLocalePath();
const auth = useAuthStore();

defineProps<{ error: NuxtError }>();

const leave = (path: string) => clearError({ redirect: localePath(path) });

// This page replaces app.vue, so it sets the language and theme itself.
useAppHead();
useSeoMeta({
  title: () => t("errorPage.seoTitle"),
  ogTitle: () => t("errorPage.seoTitle"),
});
</script>
