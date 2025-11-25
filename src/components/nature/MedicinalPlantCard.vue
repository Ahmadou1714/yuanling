<script setup lang="ts">
import type { MedicinalPlant } from "../../types/nature";

defineProps<{
  plant: MedicinalPlant;
}>();
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
    <img :src="plant.image" :alt="plant.nom_chinois" class="w-full h-48 object-cover" />

    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ plant.nom_chinois }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">{{ plant.pinyin }}</p>
        </div>
        <span
          class="px-3 py-1 text-sm rounded-full"
          :class="{
            'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400': plant.niveau_rarete.includes('非常稀有'),
            'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400':
              plant.niveau_rarete.includes('稀有'),
            'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400':
              plant.niveau_rarete.includes('常见'),
          }"
        >
          {{ plant.niveau_rarete }}
        </span>
      </div>

      <p class="text-gray-600 dark:text-gray-300 mb-4">{{ plant.description }}</p>

      <div class="space-y-2">
        <div class="flex items-start gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-medium">功效：</span>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ plant.proprietes_medicinales }}</p>
        </div>

        <div class="flex items-start gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-medium">产地：</span>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ plant.region_origine }}</p>
        </div>

        <div class="flex items-start gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-medium">采收期：</span>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ plant.saison_recolte }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
