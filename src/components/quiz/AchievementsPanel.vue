<!-- AchievementsPanel.vue -->
<script setup lang="ts">
import { computed } from "vue";
import { useAchievementsStore } from "../../stores/achievementsStore";
import ChineseBadge from "../common/ChineseBadge.vue";

const achievementsStore = useAchievementsStore();

const timeRemaining = computed(() => {
  const now = new Date();
  const end = new Date(achievementsStore.weeklyChallenge.endDate);
  const diff = end.getTime() - now.getTime();

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  return `${days}天${hours}小时`;
});

const weeklyProgress = computed(() => {
  const { progress, requirement } = achievementsStore.weeklyChallenge;
  return Math.min((progress / requirement) * 100, 100);
});
</script>

<template>
  <div class="space-y-8">
    <!-- Défi hebdomadaire -->
    <div class="bg-white dark:bg-gray-800 rounded-xl p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
          {{ achievementsStore.weeklyChallenge.name }}
        </h3>
        <span class="text-sm text-gray-500">剩余时间: {{ timeRemaining }}</span>
      </div>

      <p class="text-gray-600 dark:text-gray-400 mb-4">
        {{ achievementsStore.weeklyChallenge.description }}
      </p>

      <!-- Barre de progression -->
      <div class="relative pt-1">
        <div class="flex mb-2 items-center justify-between">
          <div>
            <span
              class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full"
              :class="{
                'text-green-600 bg-green-200': weeklyProgress >= 100,
                'text-primary-600 bg-primary-200': weeklyProgress < 100,
              }"
            >
              进度
            </span>
          </div>
          <div class="text-right">
            <span class="text-xs font-semibold inline-block">
              {{ achievementsStore.weeklyChallenge.progress }}/{{ achievementsStore.weeklyChallenge.requirement }}
            </span>
          </div>
        </div>
        <div class="overflow-hidden h-2 mb-4 text-xs flex rounded bg-primary-200">
          <div
            :style="{ width: weeklyProgress + '%' }"
            class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500"
            :class="{
              'bg-green-500': weeklyProgress >= 100,
              'bg-primary-500': weeklyProgress < 100,
            }"
          ></div>
        </div>
      </div>

      <!-- Récompense -->
      <div class="mt-4 flex items-center space-x-2">
        <span class="text-sm text-gray-600 dark:text-gray-400">奖励:</span>
        <ChineseBadge
          :type="achievementsStore.weeklyChallenge.reward.badge.type"
          :name="achievementsStore.weeklyChallenge.reward.badge.name"
        />
        <span class="text-primary-600 font-medium">+{{ achievementsStore.weeklyChallenge.reward.points }} 积分</span>
      </div>
    </div>

    <!-- Liste des succès -->
    <div class="bg-white dark:bg-gray-800 rounded-xl p-6">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">成就</h3>

      <div class="grid gap-4">
        <div
          v-for="achievement in achievementsStore.achievements"
          :key="achievement.id"
          class="flex items-center p-4 rounded-lg transition-colors"
          :class="{
            'bg-gray-50 dark:bg-gray-700': !achievement.unlocked,
            'bg-green-50 dark:bg-green-900/20': achievement.unlocked,
          }"
        >
          <div class="flex-shrink-0 text-2xl mr-4">{{ achievement.icon }}</div>

          <div class="flex-1">
            <h4 class="font-medium text-gray-900 dark:text-white">
              {{ achievement.name }}
              <span v-if="achievement.unlocked" class="ml-2 text-green-500">✓</span>
            </h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ achievement.description }}</p>

            <!-- Barre de progression -->
            <div v-if="!achievement.unlocked" class="mt-2 relative pt-1">
              <div class="overflow-hidden h-1 flex rounded bg-gray-200 dark:bg-gray-600">
                <div
                  :style="{ width: (achievement.progress / achievement.requirement) * 100 + '%' }"
                  class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-500 transition-all duration-500"
                ></div>
              </div>
              <div class="flex justify-end mt-1">
                <span class="text-xs text-gray-500"> {{ achievement.progress }}/{{ achievement.requirement }} </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
