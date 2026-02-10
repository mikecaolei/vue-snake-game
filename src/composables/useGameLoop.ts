import { ref, watch } from 'vue';
import { useGameStore } from '@/stores/gameStore';

export function useGameLoop() {
  const gameStore = useGameStore();
  const gameInterval = ref<number | null>(null);

  const startLoop = () => {
    if (gameInterval.value) {
      stopLoop();
    }

    gameInterval.value = window.setInterval(() => {
      if (gameStore.isPlaying) {
        gameStore.moveSnake();
      }
    }, gameStore.speed);
  };

  const stopLoop = () => {
    if (gameInterval.value) {
      clearInterval(gameInterval.value);
      gameInterval.value = null;
    }
  };

  // Watch for speed changes and restart loop
  watch(() => gameStore.speed, () => {
    if (gameStore.isPlaying) {
      startLoop();
    }
  });

  // Watch for game state changes
  watch(() => gameStore.gameState, (newState) => {
    if (newState === 'playing') {
      startLoop();
    } else {
      stopLoop();
    }
  });

  return {
    startLoop,
    stopLoop,
  };
}
