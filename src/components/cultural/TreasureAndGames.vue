<script setup lang="ts">
import { useGameStore } from '../../stores/gameStore';
import type { CulturalTreasure, MiniGame } from '../../types/cultural';

const gameStore = useGameStore();

interface Props {
  treasures: CulturalTreasure[];
  games: MiniGame[];
}

defineProps<Props>();

function collectTreasure(treasure: CulturalTreasure) {
  if (!treasure.isCollected) {
    treasure.isCollected = true;
    gameStore.addPoints(10, 'forum');
  }
}

function startGame(game: MiniGame) {
  if (!game.isCompleted) {
    const gameTypes = {
      memory: '记忆配对游戏',
      puzzle: '拼图游戏',
      calligraphy: '书法练习',
      riddle: '文化谜题',
    };
    alert(`即将开始${gameTypes[game.type]}: ${game.title}`);
  }
}
</script>

<template>
  <div class="mt-8 space-y-6" v-if="treasures.length > 0 || games.length > 0">
    <!-- Trésors culturels -->
    <div
      class="bg-white dark:bg-gray-800 rounded-xl p-6"
      v-if="treasures.length > 0"
    >
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        文化珍宝
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="treasure in treasures"
          :key="treasure.id"
          class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-lg transition-all"
        >
          <div class="flex items-start space-x-4">
            <img
              :src="treasure.imageUrl"
              :alt="treasure.name"
              class="w-24 h-24 object-cover rounded-lg"
            />
            <div class="flex-1">
              <div class="flex justify-between items-start">
                <h3 class="font-medium text-gray-900 dark:text-white">
                  {{ treasure.name }}
                </h3>
                <span
                  class="px-2 py-1 text-xs rounded-full"
                  :class="{
                    'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400':
                      treasure.rarity === 'legendary',
                    'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400':
                      treasure.rarity === 'rare',
                    'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300':
                      treasure.rarity === 'common',
                  }"
                >
                  {{
                    treasure.rarity === 'legendary'
                      ? '传说'
                      : treasure.rarity === 'rare'
                        ? '稀有'
                        : '普通'
                  }}
                </span>
              </div>
              <p class="text-sm text-gray-500 mt-1">
                {{ treasure.description }}
              </p>
              <div class="flex justify-between items-center mt-3">
                <span class="text-sm text-gray-600 dark:text-gray-400">{{
                  treasure.region
                }}</span>
                <button
                  @click="collectTreasure(treasure)"
                  class="px-3 py-1 text-sm font-medium rounded-lg"
                  :class="[
                    treasure.isCollected
                      ? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      : 'bg-primary-600 text-white hover:bg-primary-700',
                  ]"
                  :disabled="treasure.isCollected"
                >
                  {{ treasure.isCollected ? '已收藏' : '收藏' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mini-jeux -->
    <div
      class="bg-white dark:bg-gray-800 rounded-xl p-6"
      v-if="games.length > 0"
    >
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        趣味小游戏
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="game in games"
          :key="game.id"
          class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-lg transition-all"
        >
          <div class="flex justify-between items-start mb-2">
            <h3 class="font-medium text-gray-900 dark:text-white">
              {{ game.title }}
            </h3>
            <span
              class="px-2 py-1 text-xs rounded-full"
              :class="{
                'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400':
                  game.difficulty === 'hard',
                'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400':
                  game.difficulty === 'medium',
                'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400':
                  game.difficulty === 'easy',
              }"
            >
              {{
                game.difficulty === 'hard'
                  ? '困难'
                  : game.difficulty === 'medium'
                    ? '中等'
                    : '简单'
              }}
            </span>
          </div>
          <p class="text-sm text-gray-500 mb-3">{{ game.description }}</p>
          <div class="flex justify-between items-center">
            <div class="flex items-center space-x-2">
              <span class="text-primary-600"
                >+{{ game.reward.points }}积分</span
              >
              <span v-if="game.reward.treasure" class="text-amber-600">
                +{{
                  game.reward.treasure.rarity === 'legendary'
                    ? '传说'
                    : game.reward.treasure.rarity === 'rare'
                      ? '稀有'
                      : '普通'
                }}宝物
              </span>
            </div>
            <button
              @click="startGame(game)"
              class="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              :disabled="game.isCompleted"
            >
              {{ game.isCompleted ? '已完成' : '开始游戏' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.transition-all {
  transition: all 0.3s ease;
}

.hover\:shadow-lg:hover {
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
</style>
