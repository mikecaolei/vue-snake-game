import { defineStore } from 'pinia';
import type { GameState, Direction, Position, Difficulty } from '@/types';
import {
  GRID_SIZE,
  INITIAL_SNAKE_LENGTH,
  DIFFICULTY_CONFIG,
  FOODS_PER_LEVEL,
} from '@/utils/constants';
import {
  getNextPosition,
  isOutOfBounds,
  isPositionEqual,
  isPositionInSnake,
  calculateSpeed,
  calculateScore,
  generateRandomPosition,
} from '@/utils/gameHelpers';

interface GameStoreState {
  snake: Position[];
  direction: Direction;
  nextDirection: Direction;
  food: Position;
  gameState: GameState;
  score: number;
  level: number;
  speed: number;
  difficulty: Difficulty;
  foodEaten: number;
  highScore: number;
}

export const useGameStore = defineStore('game', {
  state: (): GameStoreState => ({
    snake: [],
    direction: 'right',
    nextDirection: 'right',
    food: { x: 0, y: 0 },
    gameState: 'idle',
    score: 0,
    level: 1,
    speed: DIFFICULTY_CONFIG.medium.baseSpeed,
    difficulty: 'medium',
    foodEaten: 0,
    highScore: 0,
  }),

  getters: {
    isPlaying: (state) => state.gameState === 'playing',
    isPaused: (state) => state.gameState === 'paused',
    isGameOver: (state) => state.gameState === 'gameOver',
    isIdle: (state) => state.gameState === 'idle',
    snakeHead: (state) => state.snake[0],
  },

  actions: {
    initGame(difficulty: Difficulty = 'medium') {
      this.difficulty = difficulty;
      this.speed = DIFFICULTY_CONFIG[difficulty].baseSpeed;
      this.level = 1;
      this.score = 0;
      this.foodEaten = 0;
      this.direction = 'right';
      this.nextDirection = 'right';

      // Initialize snake in the middle
      const startX = Math.floor(GRID_SIZE.cols / 2);
      const startY = Math.floor(GRID_SIZE.rows / 2);
      this.snake = [];
      for (let i = 0; i < INITIAL_SNAKE_LENGTH; i++) {
        this.snake.push({ x: startX - i, y: startY });
      }

      this.generateFood();
      this.gameState = 'playing';
    },

    setDirection(newDirection: Direction) {
      this.nextDirection = newDirection;
    },

    moveSnake() {
      if (this.gameState !== 'playing') return;

      // Update direction (prevents 180-degree turns)
      this.direction = this.nextDirection;

      const head = this.snake[0];
      if (!head) return; // Safety check

      const newHead = getNextPosition(head, this.direction);

      // Check collisions
      if (this.checkCollision(newHead)) {
        this.gameOver();
        return;
      }

      // Add new head
      this.snake.unshift(newHead);

      // Check if food is eaten
      if (isPositionEqual(newHead, this.food)) {
        this.eatFood();
      } else {
        // Remove tail if no food eaten
        this.snake.pop();
      }
    },

    checkCollision(position: Position): boolean {
      // Check wall collision
      if (isOutOfBounds(position)) {
        return true;
      }

      // Check self collision (skip head)
      return isPositionInSnake(position, this.snake.slice(1));
    },

    eatFood() {
      this.foodEaten++;
      this.score = calculateScore(this.foodEaten, this.difficulty);

      // Level up every FOODS_PER_LEVEL foods
      if (this.foodEaten % FOODS_PER_LEVEL === 0) {
        this.level++;
        this.speed = calculateSpeed(this.level, this.difficulty);
      }

      this.generateFood();
    },

    generateFood() {
      let newFood: Position;
      do {
        newFood = generateRandomPosition();
      } while (isPositionInSnake(newFood, this.snake));

      this.food = newFood;
    },

    togglePause() {
      if (this.gameState === 'playing') {
        this.gameState = 'paused';
      } else if (this.gameState === 'paused') {
        this.gameState = 'playing';
      }
    },

    gameOver() {
      this.gameState = 'gameOver';
      if (this.score > this.highScore) {
        this.highScore = this.score;
      }
    },

    resetGame() {
      this.gameState = 'idle';
    },
  },
});
