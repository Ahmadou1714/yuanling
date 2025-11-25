<script setup lang="ts">
import type { Artisanat } from "../../types/culture";

defineProps<{
  artisanat: Artisanat;
}>();
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
    <img :src="artisanat.image" :alt="artisanat.nom_chinois" class="w-full h-48 object-cover" />

    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ artisanat.nom_chinois }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">{{ artisanat.pinyin }}</p>
        </div>
        <span
          class="px-3 py-1 text-sm rounded-full"
          :class="{
            'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400':
              artisanat.statut_patrimoine === '世界非物质文化遗产',
            'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400':
              artisanat.statut_patrimoine === '国家级非物质文化遗产',
            'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400':
              artisanat.statut_patrimoine === '省级非物质文化遗产',
          }"
        >
          {{ artisanat.statut_patrimoine }}
        </span>
      </div>

      <p class="text-gray-600 dark:text-gray-300 mb-4">{{ artisanat.description }}</p>

      <div class="space-y-4">
        <div class="flex items-center gap-2">
          <span class="text-sm font-medium text-primary-600 dark:text-primary-400">类别：</span>
          <span class="text-sm text-gray-600 dark:text-gray-300">{{ artisanat.categorie }}</span>
        </div>

        <div class="flex items-center gap-2">
          <span class="text-sm font-medium text-primary-600 dark:text-primary-400">产地：</span>
          <span class="text-sm text-gray-600 dark:text-gray-300">{{ artisanat.region_origine }}</span>
        </div>

        <div>
          <h4 class="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">材料</h4>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="materiau in artisanat.materiaux"
              :key="materiau"
              class="px-2 py-1 text-sm rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              {{ materiau }}
            </span>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">工艺技法</h4>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="technique in artisanat.techniques"
              :key="technique"
              class="px-2 py-1 text-sm rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400"
            >
              {{ technique }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
