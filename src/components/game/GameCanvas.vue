<template>
  <div class="space-y-4">
    <GameBoard />
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <GameStats />
      <div class="space-y-4">
        <DifficultySelector ref="difficultySelectorRef" />
        <GameControls @start="handleStart" @restart="handleRestart" />
      </div>
    </div>
    <GameOverModal
      :show="showGameOver"
      @play-again="handlePlayAgain"
      @view-leaderboard="handleViewLeaderboard"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useGameStore } from '@/stores/gameStore';
import { useGameLoop } from '@/composables/useGameLoop';
import { useKeyboardControls } from '@/composables/useKeyboardControls';
import GameBoard from './GameBoard.vue';
import GameStats from './GameStats.vue';
import GameControls from './GameControls.vue';
import DifficultySelector from './DifficultySelector.vue';
import GameOverModal from './GameOverModal.vue';

const router = useRouter();
const gameStore = useGameStore();
const { startLoop, stopLoop } = useGameLoop();
const showGameOver = ref(false);
const difficultySelectorRef = ref<InstanceType<typeof DifficultySelector>>();

// Initialize keyboard controls
useKeyboardControls();

const handleStart = () => {
  const difficulty = difficultySelectorRef.value?.selectedDifficulty || 'medium';
  gameStore.initGame(difficulty);
  startLoop();
};

const handleRestart = () => {
  stopLoop();
  gameStore.resetGame();
  showGameOver.value = false;
};

const handlePlayAgain = () => {
  showGameOver.value = false;
  handleRestart();
  setTimeout(() => {
    handleStart();
  }, 100);
};

const handleViewLeaderboard = () => {
  showGameOver.value = false;
  stopLoop();
  router.push('/leaderboard');
};

// Watch for game over
watch(() => gameStore.isGameOver, (isGameOver) => {
  if (isGameOver) {
    showGameOver.value = true;
    stopLoop();
  }
});

// Cleanup on unmount
onUnmounted(() => {
  stopLoop();
});
</script>
