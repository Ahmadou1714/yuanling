<script setup lang="ts">
import { computed } from "vue";
import type { TreasureCollection } from "../../stores/treasureStore";
import { useTreasureStore } from "../../stores/treasureStore";
import ChineseBadge from "../common/ChineseBadge.vue";

const treasureStore = useTreasureStore();

const collectionsByRegion = computed(() => {
  const grouped: Record<string, TreasureCollection[]> = {};
  treasureStore.collections.forEach((collection) => {
    if (!grouped[collection.region]) {
      grouped[collection.region] = [];
    }
    grouped[collection.region].push(collection);
  });
  return grouped;
});
</script>

<template>
  <div class="space-y-8">
    <div
      v-for="(collections, region) in collectionsByRegion"
      :key="region"
      class="bg-white dark:bg-gray-800 rounded-xl p-6"
    >
      <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4">{{ region }}文化珍藏</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="collection in collections"
          :key="collection.id"
          class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-lg transition-all"
        >
          <div class="flex justify-between items-start mb-3">
            <div>
              <h4 class="font-medium text-gray-900 dark:text-white">{{ collection.name }}</h4>
              <p class="text-sm text-gray-500">{{ collection.description }}</p>
            </div>
            <div v-if="collection.rewards.badge">
              <ChineseBadge :type="collection.rewards.badge.type" :name="collection.rewards.badge.name" />
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex justify-between text-sm">
              <span class="text-gray-600 dark:text-gray-400">进度</span>
              <span class="font-medium">{{ collection.progress }}/{{ collection.total }}</span>
            </div>

            <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                class="h-full bg-primary-600 transition-all duration-500"
                :style="{ width: `${(collection.progress / collection.total) * 100}%` }"
              ></div>
            </div>

            <div class="flex justify-between items-center text-sm">
              <span class="text-primary-600">+{{ collection.rewards.points }} 积分</span>
              <span
                class="px-2 py-1 rounded-full text-xs"
                :class="[
                  collection.progress === collection.total
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
                ]"
              >
                {{ collection.progress === collection.total ? "已完成" : "进行中" }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.collection-card {
  transition: all 0.3s ease;
}

.collection-card:hover {
  transform: translateY(-2px);
}
</style>
