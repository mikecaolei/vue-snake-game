import { onMounted, onUnmounted } from 'vue';
import { useGameStore } from '@/stores/gameStore';
import type { Direction } from '@/types';
import { isOppositeDirection } from '@/utils/gameHelpers';

export function useKeyboardControls() {
  const gameStore = useGameStore();

  const handleKeyPress = (event: KeyboardEvent) => {
    // Prevent default for arrow keys and space
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
      event.preventDefault();
    }

    const keyMap: Record<string, Direction> = {
      'ArrowUp': 'up',
      'w': 'up',
      'W': 'up',
      'ArrowDown': 'down',
      's': 'down',
      'S': 'down',
      'ArrowLeft': 'left',
      'a': 'left',
      'A': 'left',
      'ArrowRight': 'right',
      'd': 'right',
      'D': 'right',
    };

    const newDirection = keyMap[event.key];

    if (newDirection && gameStore.isPlaying) {
      // Prevent 180-degree turns
      if (!isOppositeDirection(newDirection, gameStore.direction)) {
        gameStore.setDirection(newDirection);
      }
    }

    // Space key for pause/resume
    if (event.key === ' ') {
      if (gameStore.isPlaying || gameStore.isPaused) {
        gameStore.togglePause();
      }
    }
  };

  onMounted(() => {
    window.addEventListener('keydown', handleKeyPress);
  });

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyPress);
  });

  return {
    handleKeyPress,
  };
}
