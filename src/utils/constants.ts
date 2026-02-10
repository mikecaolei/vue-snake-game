import type { Difficulty } from '@/types';

// Grid configuration
export const GRID_SIZE = {
  rows: 20,
  cols: 20,
};

export const CELL_SIZE = 20;

// Difficulty configurations
export const DIFFICULTY_CONFIG: Record<Difficulty, { baseSpeed: number; scoreMultiplier: number }> = {
  easy: { baseSpeed: 200, scoreMultiplier: 1 },
  medium: { baseSpeed: 150, scoreMultiplier: 1.5 },
  hard: { baseSpeed: 100, scoreMultiplier: 2 },
  expert: { baseSpeed: 80, scoreMultiplier: 3 },
};

// Game constants
export const INITIAL_SNAKE_LENGTH = 3;
export const FOOD_SCORE = 10;
export const FOODS_PER_LEVEL = 5;
export const MIN_SPEED = 50;
export const SPEED_DECREASE_PER_LEVEL = 10;

// Colors
export const COLORS = {
  background: '#1f2937',
  grid: '#374151',
  snakeHead: '#10b981',
  snakeBody: '#34d399',
  food: '#f59e0b',
};
