<template>
  <div class="container mx-auto px-4 py-8">
    <div class="max-w-4xl mx-auto">
      <LeaderboardPanel />
      <div class="mt-6 text-center">
        <BaseButton variant="primary" @click="$router.push('/')">
          Back to Game
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LeaderboardPanel from '@/components/leaderboard/LeaderboardPanel.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
</script>
