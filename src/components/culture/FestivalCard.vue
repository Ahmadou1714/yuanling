<script setup lang="ts">
import type { Festival } from "../../types/culture";

defineProps<{
  festival: Festival;
}>();
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
    <img :src="festival.image" :alt="festival.nom_chinois" class="w-full h-48 object-cover" />

    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ festival.nom_chinois }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">{{ festival.pinyin }}</p>
        </div>
        <span
          class="px-3 py-1 text-sm rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400"
        >
          {{ festival.date }}
        </span>
      </div>

      <p class="text-gray-600 dark:text-gray-300 mb-4">{{ festival.description }}</p>

      <div class="space-y-4">
        <div>
          <h4 class="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">起源</h4>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ festival.origine }}</p>
        </div>

        <div>
          <h4 class="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">主要活动</h4>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="activite in festival.activites"
              :key="activite"
              class="px-2 py-1 text-sm rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              {{ activite }}
            </span>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">文化符号</h4>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="symbole in festival.symboles"
              :key="symbole"
              class="px-2 py-1 text-sm rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
            >
              {{ symbole }}
            </span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <span class="text-sm font-medium text-primary-600 dark:text-primary-400">地区：</span>
          <span class="text-sm text-gray-600 dark:text-gray-300">{{ festival.region }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
