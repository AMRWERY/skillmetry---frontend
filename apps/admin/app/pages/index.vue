<template>
  <div />
</template>

<script lang="ts" setup>
const localePath = useLocalePath();

const { signedIn } = useAuthStore();

// The bare address is not a private page: send a signed-out visitor to sign in.
await navigateTo(localePath(signedIn ? "/staff" : "/auth/sign-in"), { replace: true });
</script>