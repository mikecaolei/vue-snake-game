<template>
  <BaseCard title="Leaderboard">
    <div class="space-y-4">
      <div class="flex gap-2">
        <button
          v-for="diff in difficulties"
          :key="diff"
          :class="[
            'px-4 py-2 rounded-lg text-sm font-semibold transition-colors capitalize',
            selectedDifficulty === diff
              ? 'bg-primary text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          ]"
          @click="selectedDifficulty = diff"
        >
          {{ diff }}
        </button>
        <button
          :class="[
            'px-4 py-2 rounded-lg text-sm font-semibold transition-colors',
            selectedDifficulty === null
              ? 'bg-primary text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          ]"
          @click="selectedDifficulty = null"
        >
          All
        </button>
      </div>

      <div v-if="displayedEntries.length === 0" class="text-center py-8 text-gray-400">
        No scores yet. Be the first to play!
      </div>

      <div v-else class="space-y-2 max-h-96 overflow-y-auto">
        <LeaderboardItem
          v-for="(entry, index) in displayedEntries"
          :key="entry.id"
          :entry="entry"
          :rank="index + 1"
        />
      </div>

      <div v-if="leaderboardStore.entries.length > 0" class="pt-4 border-t border-gray-600">
        <BaseButton variant="danger" @click="handleClearHistory">
          Clear History
        </BaseButton>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useLeaderboardStore } from '@/stores/leaderboardStore';
import type { Difficulty } from '@/types';
import BaseCard from '@/components/ui/BaseCard.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import LeaderboardItem from './LeaderboardItem.vue';

const leaderboardStore = useLeaderboardStore();
const selectedDifficulty = ref<Difficulty | null>(null);

const difficulties: Difficulty[] = ['easy', 'medium', 'hard', 'expert'];

const displayedEntries = computed(() => {
  if (selectedDifficulty.value === null) {
    return leaderboardStore.topScores;
  }
  return leaderboardStore.getTopScoresByDifficulty(selectedDifficulty.value);
});

const handleClearHistory = () => {
  if (confirm('Are you sure you want to clear all leaderboard history?')) {
    leaderboardStore.clearHistory();
  }
};
</script>
