<template>
  <div
    class="flex items-center justify-between p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors"
  >
    <div class="flex items-center gap-4">
      <div
        :class="[
          'text-2xl font-bold w-10 h-10 flex items-center justify-center rounded-full',
          rankClass
        ]"
      >
        {{ rank }}
      </div>
      <div>
        <div class="font-semibold">
          {{ entry.playerName || 'Anonymous' }}
        </div>
        <div class="text-sm text-gray-400">
          {{ formattedDate }}
        </div>
      </div>
    </div>
    <div class="text-right">
      <div class="text-2xl font-bold text-success">
        {{ entry.score }}
      </div>
      <div class="text-xs text-gray-400">
        Level {{ entry.level }} • {{ entry.foodEaten }} food •
        <span class="capitalize">{{ entry.difficulty }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { LeaderboardEntry } from '@/types';

interface Props {
  entry: LeaderboardEntry;
  rank: number;
}

const props = defineProps<Props>();

const rankClass = computed(() => {
  if (props.rank === 1) return 'bg-warning text-white';
  if (props.rank === 2) return 'bg-gray-400 text-white';
  if (props.rank === 3) return 'bg-amber-700 text-white';
  return 'bg-gray-600 text-gray-300';
});

const formattedDate = computed(() => {
  const date = new Date(props.entry.date);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
});
</script>
