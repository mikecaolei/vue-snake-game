import type { Position, Direction, Difficulty } from '@/types';
import { GRID_SIZE, DIFFICULTY_CONFIG, MIN_SPEED, SPEED_DECREASE_PER_LEVEL } from './constants';

export const isOppositeDirection = (newDir: Direction, currentDir: Direction): boolean => {
  const opposites: Record<Direction, Direction> = {
    up: 'down',
    down: 'up',
    left: 'right',
    right: 'left',
  };
  return opposites[newDir] === currentDir;
};

export const getNextPosition = (position: Position, direction: Direction): Position => {
  const moves: Record<Direction, Position> = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
  };

  const move = moves[direction];
  return {
    x: position.x + move.x,
    y: position.y + move.y,
  };
};

export const isPositionEqual = (pos1: Position, pos2: Position): boolean => {
  return pos1.x === pos2.x && pos1.y === pos2.y;
};

export const isOutOfBounds = (position: Position): boolean => {
  return (
    position.x < 0 ||
    position.x >= GRID_SIZE.cols ||
    position.y < 0 ||
    position.y >= GRID_SIZE.rows
  );
};

export const isPositionInSnake = (position: Position, snake: Position[]): boolean => {
  return snake.some(segment => isPositionEqual(segment, position));
};

export const calculateSpeed = (level: number, difficulty: Difficulty): number => {
  const baseSpeed = DIFFICULTY_CONFIG[difficulty].baseSpeed;
  const speedDecrease = Math.floor(level / 3) * SPEED_DECREASE_PER_LEVEL;
  return Math.max(MIN_SPEED, baseSpeed - speedDecrease);
};

export const calculateScore = (foodEaten: number, difficulty: Difficulty): number => {
  const multiplier = DIFFICULTY_CONFIG[difficulty].scoreMultiplier;
  return Math.floor(foodEaten * 10 * multiplier);
};

export const generateRandomPosition = (): Position => {
  return {
    x: Math.floor(Math.random() * GRID_SIZE.cols),
    y: Math.floor(Math.random() * GRID_SIZE.rows),
  };
};

export const generateUniqueId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
