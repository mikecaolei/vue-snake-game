<template>
  <div class="glass-card p-6">
    <div v-if="title" class="text-xl font-bold mb-4">
      {{ title }}
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string;
}

defineProps<Props>();
</script>
