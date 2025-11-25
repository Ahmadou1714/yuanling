<script setup lang="ts">
import type { EcologicalPractice } from "../../types/nature";

defineProps<{
  practice: EcologicalPractice;
}>();
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
    <img :src="practice.image" :alt="practice.nom_chinois" class="w-full h-64 object-cover" />

    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ practice.nom_chinois }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">{{ practice.pinyin }}</p>
        </div>
        <span
          class="px-3 py-1 text-sm rounded-full"
          :class="{
            'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400':
              practice.etat_actuel.includes('广泛使用'),
            'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400':
              practice.etat_actuel.includes('部分使用'),
            'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400': practice.etat_actuel.includes('濒危'),
          }"
        >
          {{ practice.etat_actuel }}
        </span>
      </div>

      <p class="text-gray-600 dark:text-gray-300 mb-4">{{ practice.description }}</p>

      <div class="space-y-2">
        <div class="flex items-start gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-medium">产地：</span>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ practice.region_origine }}</p>
        </div>

        <div class="flex items-start gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-medium">环境影响：</span>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ practice.impact_environnemental }}</p>
        </div>

        <div class="flex items-start gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-medium">保护措施：</span>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ practice.preservation }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
