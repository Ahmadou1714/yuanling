<script setup lang="ts">
import { ref } from "vue";
import ChineseAvatar from "../components/common/ChineseAvatar.vue";
import ChineseBadge from "../components/common/ChineseBadge.vue";

const leaderboard = ref([
  {
    rank: 1,
    name: "文化达人",
    score: 2500,
    seed: "master123",
    badges: [
      { type: "expert" as const, name: "四川美食专家" },
      { type: "master" as const, name: "茶艺大师" },
    ],
  },
  {
    rank: 2,
    name: "美食探索者",
    score: 2350,
    seed: "explorer456",
    badges: [{ type: "expert" as const, name: "点心达人" }],
  },
  {
    rank: 3,
    name: "文化传承者",
    score: 2200,
    seed: "heritage789",
    badges: [{ type: "champion" as const, name: "江南小吃王" }],
  },
]);

const categories = ref([
  { id: "all", name: "总榜" },
  { id: "monthly", name: "月榜" },
  { id: "weekly", name: "周榜" },
]);

const selectedCategory = ref("all");
</script>

<template>
  <div class="space-y-8">
    <header class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">排行榜</h1>
      <div class="flex justify-center space-x-4">
        <button
          v-for="category in categories"
          :key="category.id"
          class="px-4 py-2 rounded-full transition-colors"
          :class="[
            selectedCategory === category.id
              ? 'bg-primary-600 text-white'
              : 'text-gray-600 hover:text-primary-600 dark:text-gray-300',
          ]"
          @click="selectedCategory = category.id"
        >
          {{ category.name }}
        </button>
      </div>
    </header>

    <div class="max-w-3xl mx-auto">
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div class="divide-y divide-gray-200 dark:divide-gray-700">
          <div v-for="user in leaderboard" :key="user.rank" class="p-6">
            <div class="flex items-center space-x-4">
              <div class="flex-shrink-0">
                <div class="relative">
                  <ChineseAvatar :seed="user.seed" size="md" />
                  <div
                    class="absolute -top-1 -right-1 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-medium"
                  >
                    {{ user.rank }}
                  </div>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-lg font-semibold text-gray-900 dark:text-white truncate">
                  {{ user.name }}
                </p>
                <div class="flex flex-wrap gap-2 mt-1">
                  <ChineseBadge v-for="badge in user.badges" :key="badge.name" :type="badge.type" :name="badge.name" />
                </div>
              </div>
              <div class="flex-shrink-0 text-right">
                <p class="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {{ user.score }}
                </p>
                <p class="text-sm text-gray-500 dark:text-gray-400">积分</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
