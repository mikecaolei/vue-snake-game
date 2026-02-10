<template>
  <header class="glass-card p-6 mb-8">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <div class="text-4xl">🐍</div>
        <div>
          <h1 class="text-3xl font-bold">Snake Game</h1>
          <p class="text-sm text-gray-400">Classic game with modern design</p>
        </div>
      </div>
      <nav class="flex gap-3">
        <BaseButton
          :variant="$route.path === '/' ? 'primary' : 'secondary'"
          @click="$router.push('/')"
        >
          Play
        </BaseButton>
        <BaseButton
          :variant="$route.path === '/leaderboard' ? 'primary' : 'secondary'"
          @click="$router.push('/leaderboard')"
        >
          Leaderboard
        </BaseButton>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue';
</script>
