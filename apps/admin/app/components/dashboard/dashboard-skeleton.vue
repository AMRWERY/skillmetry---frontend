<template>
  <div class="space-y-5">
    <VSkeletonStats />
    <div class="grid gap-5 xl:grid-cols-5">
      <VSkeletonPanel class="xl:col-span-3" :rows="5" bars />
      <VSkeletonPanel class="xl:col-span-2" :rows="4" />
    </div>
    <div class="grid gap-5 xl:grid-cols-2">
      <VSkeletonPanel :rows="4" />
      <VSkeletonPanel :rows="4" bars />
    </div>
  </div>
</template>
