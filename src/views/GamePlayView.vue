<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import MemoryGame from "../components/games/MemoryGame.vue";
import { useGamesStore } from "../stores/gamesStore";

const route = useRoute();
const router = useRouter();
const gamesStore = useGamesStore();

const gameId = computed(() => route.params.id as string);
const game = computed(() => gamesStore.games.find((g) => g.id === gameId.value));

function goBack() {
  router.push("/games");
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
    <div class="container mx-auto px-4">
      <button
        class="mb-8 flex items-center text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400"
        @click="goBack"
      >
        <span class="mr-2">←</span>
        返回游戏列表
      </button>

      <template v-if="game">
        <MemoryGame v-if="game.type === 'memory'" :game-id="gameId" />
        <!-- Ajouter d'autres types de jeux ici -->
      </template>
      <div v-else class="text-center text-gray-600 dark:text-gray-300">游戏未找到</div>
    </div>
  </div>
</template>
