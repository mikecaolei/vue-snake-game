<template>
  <canvas
    ref="canvasRef"
    :width="canvasWidth"
    :height="canvasHeight"
    class="game-canvas bg-gray-800"
  />
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue';
import { useGameStore } from '@/stores/gameStore';
import { GRID_SIZE, CELL_SIZE, COLORS } from '@/utils/constants';

const gameStore = useGameStore();
const canvasRef = ref<HTMLCanvasElement>();

const canvasWidth = computed(() => GRID_SIZE.cols * CELL_SIZE);
const canvasHeight = computed(() => GRID_SIZE.rows * CELL_SIZE);

const drawGrid = (ctx: CanvasRenderingContext2D) => {
  ctx.strokeStyle = COLORS.grid;
  ctx.lineWidth = 0.5;

  for (let i = 0; i <= GRID_SIZE.cols; i++) {
    ctx.beginPath();
    ctx.moveTo(i * CELL_SIZE, 0);
    ctx.lineTo(i * CELL_SIZE, canvasHeight.value);
    ctx.stroke();
  }

  for (let i = 0; i <= GRID_SIZE.rows; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * CELL_SIZE);
    ctx.lineTo(canvasWidth.value, i * CELL_SIZE);
    ctx.stroke();
  }
};

const drawSnake = (ctx: CanvasRenderingContext2D) => {
  gameStore.snake.forEach((segment, index) => {
    const isHead = index === 0;
    const x = segment.x * CELL_SIZE;
    const y = segment.y * CELL_SIZE;

    // Draw rounded rectangle
    ctx.fillStyle = isHead ? COLORS.snakeHead : COLORS.snakeBody;
    ctx.beginPath();
    ctx.roundRect(x + 1, y + 1, CELL_SIZE - 2, CELL_SIZE - 2, 4);
    ctx.fill();

    // Add eyes to head
    if (isHead) {
      ctx.fillStyle = '#ffffff';
      const eyeSize = 3;
      const eyeOffset = 6;

      if (gameStore.direction === 'right') {
        ctx.fillRect(x + CELL_SIZE - eyeOffset, y + 5, eyeSize, eyeSize);
        ctx.fillRect(x + CELL_SIZE - eyeOffset, y + CELL_SIZE - 8, eyeSize, eyeSize);
      } else if (gameStore.direction === 'left') {
        ctx.fillRect(x + eyeOffset - eyeSize, y + 5, eyeSize, eyeSize);
        ctx.fillRect(x + eyeOffset - eyeSize, y + CELL_SIZE - 8, eyeSize, eyeSize);
      } else if (gameStore.direction === 'up') {
        ctx.fillRect(x + 5, y + eyeOffset - eyeSize, eyeSize, eyeSize);
        ctx.fillRect(x + CELL_SIZE - 8, y + eyeOffset - eyeSize, eyeSize, eyeSize);
      } else {
        ctx.fillRect(x + 5, y + CELL_SIZE - eyeOffset, eyeSize, eyeSize);
        ctx.fillRect(x + CELL_SIZE - 8, y + CELL_SIZE - eyeOffset, eyeSize, eyeSize);
      }
    }
  });
};

const drawFood = (ctx: CanvasRenderingContext2D) => {
  const x = gameStore.food.x * CELL_SIZE + CELL_SIZE / 2;
  const y = gameStore.food.y * CELL_SIZE + CELL_SIZE / 2;
  const radius = CELL_SIZE / 2 - 2;

  // Draw circle with gradient
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, '#fbbf24');
  gradient.addColorStop(1, COLORS.food);

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
};

const drawGame = () => {
  const canvas = canvasRef.value;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Clear canvas
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, canvasWidth.value, canvasHeight.value);

  // Draw grid
  drawGrid(ctx);

  // Draw food
  if (gameStore.gameState !== 'idle') {
    drawFood(ctx);
  }

  // Draw snake
  if (gameStore.snake.length > 0) {
    drawSnake(ctx);
  }

  // Draw pause overlay
  if (gameStore.isPaused) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvasWidth.value, canvasHeight.value);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PAUSED', canvasWidth.value / 2, canvasHeight.value / 2);
  }
};

// Watch for game state changes
watch(
  () => [gameStore.snake, gameStore.food, gameStore.gameState, gameStore.direction],
  drawGame,
  { deep: true }
);

onMounted(() => {
  drawGame();
});
</script>
