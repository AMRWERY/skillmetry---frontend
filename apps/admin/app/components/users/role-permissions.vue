<template>
  <section class="grid gap-4 md:grid-cols-3">
    <article v-for="(count, role) in permissions" :key="role" class="sm-card p-4">
      <h2 class="text-sm font-bold">{{ t(`users.roles.${role}`) }}</h2>
      <ul class="mt-2 list-inside list-disc space-y-1 text-xs text-content-secondary">
        <li v-for="n in count" :key="n">{{ t(`users.permissions.${role}.p${n}`) }}</li>
      </ul>
    </article>
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();

// Number of lines per role, from PRD section 4.
const permissions = { admin: 4, evaluator: 4, trainee: 3 };
</script>
