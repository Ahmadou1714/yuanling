<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";

const navigation = [
  { name: "首页", path: "/" },
  { name: "探索", path: "/explore" },
  { name: "自然与环境", path: "/nature" },
  { name: "文化传承", path: "/culture" },
  { name: "文化游戏", path: "/games" },
  { name: "论坛", path: "/forum" },
  { name: "知识问答", path: "/quiz" },
  { name: "排行榜", path: "/leaderboard" },
  { name: "我的空间", path: "/profile" },
];

const isMenuOpen = ref(false);
</script>

<template>
  <header class="bg-white/80 backdrop-blur-md shadow-sm dark:bg-gray-800/80">
    <nav class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <RouterLink to="/" class="flex items-center space-x-2">
          <span class="text-2xl font-bold text-red-600 dark:text-red-400">缘灵</span>
          <span class="text-sm text-gray-600 dark:text-gray-300">YuanLing</span>
        </RouterLink>

        <!-- Navigation desktop -->
        <div class="hidden md:flex items-center space-x-8">
          <RouterLink
            v-for="item in navigation"
            :key="item.name"
            :to="item.path"
            class="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400 transition-colors"
          >
            {{ item.name }}
          </RouterLink>
        </div>

        <!-- Menu mobile -->
        <button
          @click="isMenuOpen = !isMenuOpen"
          class="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <span class="sr-only">Menu</span>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              v-if="!isMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Menu mobile panel -->
      <div v-show="isMenuOpen" class="md:hidden mt-4 py-2 space-y-2">
        <RouterLink
          v-for="item in navigation"
          :key="item.name"
          :to="item.path"
          class="block px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
          @click="isMenuOpen = false"
        >
          {{ item.name }}
        </RouterLink>
      </div>
    </nav>
  </header>
</template>
