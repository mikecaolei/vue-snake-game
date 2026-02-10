<template>
  <BaseModal
    :show="show"
    title="Game Over!"
    :close-on-click-outside="false"
  >
    <div class="text-center space-y-4">
      <div class="text-6xl">🎮</div>

      <div v-if="isNewRecord" class="text-warning font-bold text-lg">
        🎉 New Record!
      </div>

      <div class="space-y-2">
        <div class="text-3xl font-bold text-success">{{ gameStore.score }}</div>
        <div class="text-sm text-gray-400">Final Score</div>
      </div>

      <div class="grid grid-cols-3 gap-4 text-sm">
        <div>
          <div class="font-bold text-primary">{{ gameStore.level }}</div>
          <div class="text-gray-400">Level</div>
        </div>
        <div>
          <div class="font-bold text-warning">{{ gameStore.foodEaten }}</div>
          <div class="text-gray-400">Food</div>
        </div>
        <div>
          <div class="font-bold text-purple-400 capitalize">{{ gameStore.difficulty }}</div>
          <div class="text-gray-400">Difficulty</div>
        </div>
      </div>

      <div v-if="!playerName" class="pt-4">
        <input
          v-model="nameInput"
          type="text"
          placeholder="Enter your name (optional)"
          class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-primary"
          maxlength="20"
          @keyup.enter="handleSaveScore"
        />
      </div>
    </div>

    <template #actions>
      <BaseButton variant="secondary" @click="handleViewLeaderboard">
        Leaderboard
      </BaseButton>
      <BaseButton variant="success" @click="handlePlayAgain">
        Play Again
      </BaseButton>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useGameStore } from '@/stores/gameStore';
import { useLeaderboardStore } from '@/stores/leaderboardStore';
import BaseModal from '@/components/ui/BaseModal.vue';
import BaseButton from '@/components/ui/BaseButton.vue';

interface Props {
  show: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  close: [];
  playAgain: [];
  viewLeaderboard: [];
}>();

const gameStore = useGameStore();
const leaderboardStore = useLeaderboardStore();

const nameInput = ref('');
const playerName = ref('');

const isNewRecord = computed(() => {
  return leaderboardStore.isNewRecord(gameStore.score);
});

const handleSaveScore = () => {
  if (nameInput.value.trim()) {
    playerName.value = nameInput.value.trim();
  }

  leaderboardStore.addEntry({
    score: gameStore.score,
    level: gameStore.level,
    difficulty: gameStore.difficulty,
    foodEaten: gameStore.foodEaten,
    playerName: playerName.value || undefined,
  });
};

const handlePlayAgain = () => {
  if (!playerName.value && nameInput.value.trim()) {
    handleSaveScore();
  } else if (!playerName.value) {
    handleSaveScore();
  }
  emit('playAgain');
};

const handleViewLeaderboard = () => {
  if (!playerName.value) {
    handleSaveScore();
  }
  emit('viewLeaderboard');
};

// Auto-save score when modal is shown
watch(() => props.show, (newShow) => {
  if (newShow) {
    nameInput.value = '';
    playerName.value = '';
  }
});
</script>
