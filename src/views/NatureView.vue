<script setup lang="ts">
import { ref } from "vue";
import EcologicalPracticeCard from "../components/nature/EcologicalPracticeCard.vue";
import MedicinalPlantCard from "../components/nature/MedicinalPlantCard.vue";
import TraditionalGardenCard from "../components/nature/TraditionalGardenCard.vue";
import { useNatureStore } from "../stores/natureStore";

const natureStore = useNatureStore();

const categories = ref([
  { id: "plants", name: "中药材", icon: "🌿" },
  { id: "gardens", name: "传统园林", icon: "🏯" },
  { id: "ecology", name: "生态实践", icon: "🌱" },
]);

const selectedCategory = ref("plants");
</script>

<template>
  <div class="space-y-8">
    <!-- En-tête -->
    <header class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">自然与环境</h1>
      <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">探索中国传统医药、历史园林和生态智慧</p>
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

    <!-- Contenu -->
    <div class="container mx-auto px-4">
      <!-- Plantes médicinales -->
      <div v-if="selectedCategory === 'plants'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MedicinalPlantCard v-for="plant in natureStore.medicinalPlants" :key="plant.nom_chinois" :plant="plant" />
      </div>

      <!-- Jardins traditionnels -->
      <div v-else-if="selectedCategory === 'gardens'" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TraditionalGardenCard
          v-for="garden in natureStore.traditionalGardens"
          :key="garden.nom_chinois"
          :garden="garden"
        />
      </div>

      <!-- Pratiques écologiques -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <EcologicalPracticeCard
          v-for="practice in natureStore.ecologicalPractices"
          :key="practice.nom_chinois"
          :practice="practice"
        />
      </div>
    </div>
  </div>
</template>
