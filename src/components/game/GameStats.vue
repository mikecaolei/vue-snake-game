<template>
  <BaseCard title="Statistics">
    <div class="grid grid-cols-2 gap-4">
      <div class="text-center">
        <div class="text-3xl font-bold text-success">{{ gameStore.score }}</div>
        <div class="text-sm text-gray-400">Score</div>
      </div>
      <div class="text-center">
        <div class="text-3xl font-bold text-primary">{{ gameStore.level }}</div>
        <div class="text-sm text-gray-400">Level</div>
      </div>
      <div class="text-center">
        <div class="text-2xl font-bold text-warning">{{ gameStore.foodEaten }}</div>
        <div class="text-sm text-gray-400">Food Eaten</div>
      </div>
      <div class="text-center">
        <div class="text-2xl font-bold text-purple-400">{{ gameStore.highScore }}</div>
        <div class="text-sm text-gray-400">High Score</div>
      </div>
    </div>
    <div class="mt-4 pt-4 border-t border-gray-600">
      <div class="flex justify-between text-sm">
        <span class="text-gray-400">Difficulty:</span>
        <span class="font-semibold capitalize">{{ gameStore.difficulty }}</span>
      </div>
      <div class="flex justify-between text-sm mt-2">
        <span class="text-gray-400">Speed:</span>
        <span class="font-semibold">{{ gameStore.speed }}ms</span>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore';
import BaseCard from '@/components/ui/BaseCard.vue';

const gameStore = useGameStore();
</script>
