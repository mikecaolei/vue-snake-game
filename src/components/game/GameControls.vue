<template>
  <BaseCard>
    <div class="flex flex-col gap-3">
      <BaseButton
        v-if="gameStore.isIdle"
        variant="success"
        @click="handleStart"
      >
        Start Game
      </BaseButton>

      <BaseButton
        v-if="gameStore.isPlaying"
        variant="warning"
        @click="gameStore.togglePause()"
      >
        Pause
      </BaseButton>

      <BaseButton
        v-if="gameStore.isPaused"
        variant="success"
        @click="gameStore.togglePause()"
      >
        Resume
      </BaseButton>

      <BaseButton
        v-if="!gameStore.isIdle"
        variant="danger"
        @click="handleRestart"
      >
        Restart
      </BaseButton>

      <div class="text-xs text-gray-400 text-center mt-2">
        <div>Controls: Arrow Keys or WASD</div>
        <div>Pause: Space</div>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore';
import BaseCard from '@/components/ui/BaseCard.vue';
import BaseButton from '@/components/ui/BaseButton.vue';

const emit = defineEmits<{
  start: [];
  restart: [];
}>();

const gameStore = useGameStore();

const handleStart = () => {
  emit('start');
};

const handleRestart = () => {
  emit('restart');
};
</script>
