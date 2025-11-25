<script setup lang="ts">
import type { TraditionalGarden } from "../../types/nature";

defineProps<{
  garden: TraditionalGarden;
}>();
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
    <img :src="garden.image" :alt="garden.nom_chinois" class="w-full h-64 object-cover" />

    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ garden.nom_chinois }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">{{ garden.pinyin }}</p>
        </div>
        <span
          class="px-3 py-1 text-sm rounded-full"
          :class="{
            'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400':
              garden.statut_patrimoine.includes('世界文化遗产'),
            'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300':
              !garden.statut_patrimoine.includes('世界文化遗产'),
          }"
        >
          {{ garden.statut_patrimoine }}
        </span>
      </div>

      <p class="text-gray-600 dark:text-gray-300 mb-4">{{ garden.description }}</p>

      <div class="space-y-2">
        <div class="flex items-start gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-medium">位置：</span>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ garden.localisation }}</p>
        </div>

        <div class="flex items-start gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-medium">建筑风格：</span>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ garden.style_architectural }}</p>
        </div>

        <div class="flex items-start gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-medium">历史时期：</span>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ garden.periode_historique }}</p>
        </div>

        <div class="mt-4">
          <span class="text-primary-600 dark:text-primary-400 font-medium">景点：</span>
          <div class="flex flex-wrap gap-2 mt-2">
            <span
              v-for="point in garden.points_interet"
              :key="point"
              class="px-2 py-1 text-sm rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              {{ point }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
