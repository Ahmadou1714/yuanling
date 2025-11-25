<script setup lang="ts">
import { ref } from "vue";

const regions = ref([
  {
    id: 1,
    name: "四川",
    description: "探索川菜的麻辣魅力",
    image: "/images/sichuan.jpg",
    unlocked: true,
  },
  {
    id: 2,
    name: "广东",
    description: "品味粤式茶点文化",
    image: "/images/guangdong.jpg",
    unlocked: true,
  },
  {
    id: 3,
    name: "江苏",
    description: "体验江南美食精髓",
    image: "/images/jiangnan.jpg",
    unlocked: false,
  },
]);
</script>

<template>
  <div class="space-y-8">
    <header class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">探索地区</h1>
      <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">解锁并探索中国各地区的独特文化和美食传统</p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="region in regions" :key="region.id" class="relative group">
        <div
          class="card group-hover:shadow-xl transition-shadow duration-300"
          :class="{ 'opacity-75 cursor-not-allowed': !region.unlocked }"
        >
          <img :src="region.image" :alt="region.name" class="w-full h-48 object-cover" />
          <div class="p-6">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {{ region.name }}
            </h3>
            <p class="text-gray-600 dark:text-gray-300">
              {{ region.description }}
            </p>
            <button class="mt-4 w-full btn-primary" :disabled="!region.unlocked">
              {{ region.unlocked ? "开始探索" : "未解锁" }}
            </button>
          </div>
        </div>

        <div v-if="!region.unlocked" class="absolute inset-0 flex items-center justify-center">
          <div class="bg-black/50 backdrop-blur-sm rounded-full p-3">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 15v2m0 0v2m0-2h2m-2 0H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
