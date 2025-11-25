<script setup lang="ts">
import { ref } from "vue";
import ChineseAvatar from "../components/common/ChineseAvatar.vue";
import ChineseBadge from "../components/common/ChineseBadge.vue";

const user = ref({
  name: "文化探索者",
  level: 15,
  xp: 2500,
  nextLevelXp: 3000,
  seed: "explorer123",
  achievements: [
    {
      id: 1,
      name: "四川美食专家",
      description: "完成所有四川相关的挑战",
      type: "expert" as const,
      date: "2024-03-15",
    },
    {
      id: 2,
      name: "文化传承者",
      description: "连续30天完成每日挑战",
      type: "streak" as const,
      date: "2024-03-10",
    },
    {
      id: 3,
      name: "团队领袖",
      description: "成功组织10次团队挑战",
      type: "team" as const,
      date: "2024-03-05",
    },
  ],
  stats: {
    challengesCompleted: 45,
    regionsUnlocked: 3,
    totalPoints: 2500,
    rank: 123,
  },
});
</script>

<template>
  <div class="max-w-4xl mx-auto space-y-8">
    <!-- Profile Header -->
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
      <div class="relative h-32 bg-gradient-to-r from-primary-600 to-primary-400">
        <div class="absolute -bottom-12 left-8">
          <ChineseAvatar :seed="user.seed" :level="user.level" size="lg" :showLevel="true" />
        </div>
      </div>

      <div class="pt-16 pb-8 px-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ user.name }}
            </h1>
            <p class="text-gray-600 dark:text-gray-300 mt-1">文化探索等级 {{ user.level }}</p>
          </div>
          <button class="btn-secondary">编辑资料</button>
        </div>

        <!-- Progress Bar -->
        <div class="mt-6">
          <div class="flex justify-between text-sm mb-2">
            <span class="text-gray-600 dark:text-gray-300">经验值</span>
            <span class="text-gray-900 dark:text-white">{{ user.xp }}/{{ user.nextLevelXp }}</span>
          </div>
          <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div
              class="h-full bg-primary-600 rounded-full"
              :style="{ width: `${(user.xp / user.nextLevelXp) * 100}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div v-for="(value, key) in user.stats" :key="key" class="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
        <div class="text-2xl font-bold text-primary-600 dark:text-primary-400">
          {{ value }}
        </div>
        <div class="text-sm text-gray-600 dark:text-gray-300 mt-1">
          {{ key }}
        </div>
      </div>
    </div>

    <!-- Achievements -->
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">成就</h2>
      <div class="space-y-4">
        <div
          v-for="achievement in user.achievements"
          :key="achievement.id"
          class="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
        >
          <ChineseBadge :type="achievement.type" :name="achievement.name" />
          <div class="flex-1">
            <p class="text-sm text-gray-600 dark:text-gray-300">
              {{ achievement.description }}
            </p>
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400">
            {{ achievement.date }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
