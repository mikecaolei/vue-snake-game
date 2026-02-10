import type { Difficulty } from './game';

export interface LeaderboardEntry {
  id: string;
  score: number;
  level: number;
  difficulty: Difficulty;
  date: string;
  foodEaten: number;
  playerName?: string;
}
