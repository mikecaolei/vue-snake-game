export type GameState = 'idle' | 'playing' | 'paused' | 'gameOver';
export type Direction = 'up' | 'down' | 'left' | 'right';
export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export interface Position {
  x: number;
  y: number;
}

export interface GameConfig {
  gridSize: { rows: number; cols: number };
  cellSize: number;
  initialSpeed: number;
}

export interface Snake {
  body: Position[];
  direction: Direction;
}

export interface GameData {
  snake: Position[];
  direction: Direction;
  food: Position;
  gameState: GameState;
  score: number;
  level: number;
  speed: number;
  difficulty: Difficulty;
  foodEaten: number;
}
