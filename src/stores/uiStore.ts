import { defineStore } from 'pinia';

interface UIState {
  showGameOverModal: boolean;
  showLeaderboard: boolean;
}

export const useUIStore = defineStore('ui', {
  state: (): UIState => ({
    showGameOverModal: false,
    showLeaderboard: false,
  }),

  actions: {
    openGameOverModal() {
      this.showGameOverModal = true;
    },

    closeGameOverModal() {
      this.showGameOverModal = false;
    },

    toggleLeaderboard() {
      this.showLeaderboard = !this.showLeaderboard;
    },
  },
});
