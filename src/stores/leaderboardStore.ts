import { defineStore } from 'pinia';
import type { LeaderboardEntry, Difficulty } from '@/types';
import { generateUniqueId } from '@/utils/gameHelpers';

interface LeaderboardState {
  entries: LeaderboardEntry[];
}

export const useLeaderboardStore = defineStore('leaderboard', {
  state: (): LeaderboardState => ({
    entries: [],
  }),

  getters: {
    topScores: (state) => {
      return [...state.entries]
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);
    },

    getTopScoresByDifficulty: (state) => {
      return (difficulty: Difficulty) => {
        return [...state.entries]
          .filter(entry => entry.difficulty === difficulty)
          .sort((a, b) => b.score - a.score)
          .slice(0, 10);
      };
    },

    highestScore: (state) => {
      if (state.entries.length === 0) return 0;
      return Math.max(...state.entries.map(entry => entry.score));
    },
  },

  actions: {
    addEntry(entry: Omit<LeaderboardEntry, 'id' | 'date'>) {
      const newEntry: LeaderboardEntry = {
        ...entry,
        id: generateUniqueId(),
        date: new Date().toISOString(),
      };

      this.entries.push(newEntry);

      // Keep only top 100 entries to prevent storage bloat
      if (this.entries.length > 100) {
        this.entries = [...this.entries]
          .sort((a, b) => b.score - a.score)
          .slice(0, 100);
      }
    },

    clearHistory() {
      this.entries = [];
    },

    isNewRecord(score: number): boolean {
      return score > this.highestScore;
    },
  },

  persist: {
    key: 'snake-game-leaderboard',
    storage: localStorage,
  },
});
