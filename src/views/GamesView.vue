<script setup lang="ts">
import { ref } from "vue";
import { useGamesStore } from "../stores/gamesStore";
import type { GameType } from "../types/games";

const gamesStore = useGamesStore();

const categories = ref<{ id: GameType; name: string; icon: string }[]>([
  { id: "memory", name: "记忆游戏", icon: "🎴" },
  { id: "puzzle", name: "拼图游戏", icon: "🧩" },
  { id: "riddle", name: "文化谜题", icon: "❓" },
  { id: "calligraphy", name: "书法练习", icon: "✒️" },
]);

const selectedCategory = ref<GameType>("memory");

const difficultyColors = {
  facile: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
  moyen: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
  difficile: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
};
</script>

<template>
  <div class="space-y-8">
    <!-- En-tête -->
    <header class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">文化游戏</h1>
      <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">通过趣味游戏探索中国文化</p>
    </header>

    <!-- Sélecteur de catégorie -->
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
        <span class="mr-2">{{ category.icon }}</span>
        {{ category.name }}
      </button>
    </div>

    <!-- Liste des jeux -->
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="game in gamesStore.getGamesByType(selectedCategory)"
          :key="game.id"
          class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
        >
          <div class="relative">
            <img v-if="game.image" :src="game.image" :alt="game.nom_chinois" class="w-full h-48 object-cover" />
            <div v-else class="w-full h-48 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              <span class="text-4xl">{{ categories.find((c) => c.id === game.type)?.icon }}</span>
            </div>
            <div
              class="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium"
              :class="difficultyColors[game.difficulte]"
            >
              {{ game.difficulte }}
            </div>
          </div>

          <div class="p-6">
            <div class="mb-4">
              <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ game.nom_chinois }}</h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">{{ game.pinyin }}</p>
            </div>

            <p class="text-gray-600 dark:text-gray-300 mb-4">{{ game.description }}</p>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <span class="text-sm text-gray-500 dark:text-gray-400">⏱️ {{ game.duree_estimee }}分钟</span>
                <span class="text-sm text-primary-600 dark:text-primary-400">🏆 {{ game.points }}分</span>
              </div>
              <button
                class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                :disabled="game.statut === 'verrouille'"
                @click="$router.push(`/games/${game.id}`)"
              >
                {{ game.statut === "verrouille" ? "未解锁" : "开始" }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
