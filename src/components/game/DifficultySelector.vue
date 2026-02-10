<template>
  <BaseCard title="Difficulty">
    <div class="grid grid-cols-2 gap-3">
      <button
        v-for="diff in difficulties"
        :key="diff.value"
        :class="[
          'p-3 rounded-lg border-2 transition-all duration-200',
          selectedDifficulty === diff.value
            ? 'border-primary bg-primary/20'
            : 'border-gray-600 hover:border-gray-500'
        ]"
        :disabled="!gameStore.isIdle"
        @click="selectDifficulty(diff.value)"
      >
        <div class="font-semibold">{{ diff.label }}</div>
        <div class="text-xs text-gray-400">{{ diff.speed }}ms</div>
      </button>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useGameStore } from '@/stores/gameStore';
import type { Difficulty } from '@/types';
import BaseCard from '@/components/ui/BaseCard.vue';
import { DIFFICULTY_CONFIG } from '@/utils/constants';

const gameStore = useGameStore();
const selectedDifficulty = ref<Difficulty>('medium');

const difficulties = [
  { value: 'easy' as Difficulty, label: 'Easy', speed: DIFFICULTY_CONFIG.easy.baseSpeed },
  { value: 'medium' as Difficulty, label: 'Medium', speed: DIFFICULTY_CONFIG.medium.baseSpeed },
  { value: 'hard' as Difficulty, label: 'Hard', speed: DIFFICULTY_CONFIG.hard.baseSpeed },
  { value: 'expert' as Difficulty, label: 'Expert', speed: DIFFICULTY_CONFIG.expert.baseSpeed },
];

const selectDifficulty = (difficulty: Difficulty) => {
  selectedDifficulty.value = difficulty;
};

defineExpose({
  selectedDifficulty,
});
</script>
