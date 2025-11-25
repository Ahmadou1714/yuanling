<script setup lang="ts">
import type { TraditionalArt } from "../../types/culture";

defineProps<{
  art: TraditionalArt;
}>();
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
    <img :src="art.image" :alt="art.nom_chinois" class="w-full h-48 object-cover" />

    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ art.nom_chinois }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">{{ art.pinyin }}</p>
        </div>
        <span
          class="px-3 py-1 text-sm rounded-full"
          :class="{
            'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400': art.statut === '活跃',
            'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400': art.statut === '濒危',
            'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400': art.statut === '复兴中',
          }"
        >
          {{ art.statut }}
        </span>
      </div>

      <p class="text-gray-600 dark:text-gray-300 mb-4">{{ art.description }}</p>

      <div class="space-y-4">
        <div>
          <h4 class="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">历史渊源</h4>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ art.histoire }}</p>
        </div>

        <div>
          <h4 class="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">主要技法</h4>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="technique in art.techniques"
              :key="technique"
              class="px-2 py-1 text-sm rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              {{ technique }}
            </span>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">代表大师</h4>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="maitre in art.maitres_celebres"
              :key="maitre"
              class="px-2 py-1 text-sm rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400"
            >
              {{ maitre }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
