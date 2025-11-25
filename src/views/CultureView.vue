<script setup lang="ts">
import { ref } from "vue";
import ArtisanatCard from "../components/culture/ArtisanatCard.vue";
import FestivalCard from "../components/culture/FestivalCard.vue";
import TraditionalArtCard from "../components/culture/TraditionalArtCard.vue";
import { useCultureStore } from "../stores/cultureStore";

const cultureStore = useCultureStore();

const categories = ref([
  { id: "arts", name: "传统艺术", icon: "🎨" },
  { id: "festivals", name: "传统节日", icon: "🎊" },
  { id: "artisanat", name: "传统工艺", icon: "🏺" },
]);

const selectedCategory = ref("arts");
</script>

<template>
  <div class="space-y-8">
    <!-- En-tête -->
    <header class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">文化传承</h1>
      <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">探索中国传统艺术、节日庆典和手工艺</p>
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
      <!-- Arts traditionnels -->
      <div v-if="selectedCategory === 'arts'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TraditionalArtCard v-for="art in cultureStore.traditionalArts" :key="art.nom_chinois" :art="art" />
      </div>

      <!-- Festivals -->
      <div v-else-if="selectedCategory === 'festivals'" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FestivalCard v-for="festival in cultureStore.festivals" :key="festival.nom_chinois" :festival="festival" />
      </div>

      <!-- Artisanat -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ArtisanatCard v-for="item in cultureStore.artisanat" :key="item.nom_chinois" :artisanat="item" />
      </div>
    </div>
  </div>
</template>
