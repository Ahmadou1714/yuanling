<script setup lang="ts">
import type { SeasonalTheme, ThemeMode } from "@/stores/themeStore";
import { useThemeStore } from "@/stores/themeStore";

const themeStore = useThemeStore();

const themeOptions: { value: ThemeMode; label: string; icon: string }[] = [
  { value: "light", label: "明亮模式", icon: "🌞" },
  { value: "dark", label: "暗黑模式", icon: "🌙" },
  { value: "system", label: "系统设置", icon: "💻" },
];

const seasonalOptions: { value: SeasonalTheme; label: string; icon: string }[] = [
  { value: "default", label: "默认主题", icon: "🎨" },
  { value: "spring", label: "春季主题", icon: "🌸" },
  { value: "summer", label: "夏季主题", icon: "☀️" },
  { value: "autumn", label: "秋季主题", icon: "🍁" },
  { value: "winter", label: "冬季主题", icon: "❄️" },
  { value: "newYear", label: "新年主题", icon: "🧧" },
];
</script>

<template>
  <div class="theme-selector p-4 rounded-lg bg-white dark:bg-gray-800 shadow-lg w-64">
    <div class="mb-6">
      <h3 class="text-lg font-semibold mb-3 text-gray-900 dark:text-white">主题设置</h3>

      <!-- Mode sombre/clair -->
      <div class="space-y-2">
        <button
          v-for="option in themeOptions"
          :key="option.value"
          class="theme-option w-full text-left"
          :class="{ 'theme-option-active': themeStore.currentMode === option.value }"
          @click="themeStore.setThemeMode(option.value)"
        >
          <span class="text-xl">{{ option.icon }}</span>
          <span>{{ option.label }}</span>
        </button>
      </div>
    </div>

    <!-- Thèmes saisonniers -->
    <!-- <div>
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">季节主题</h3>
        <button
          class="text-sm px-3 py-1 rounded-full transition-colors"
          :class="themeStore.isAutoSeasonal ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'"
          @click="themeStore.toggleAutoSeasonal"
        >
          {{ themeStore.isAutoSeasonal ? "自动" : "手动" }}
        </button>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <button
          v-for="option in seasonalOptions"
          :key="option.value"
          class="seasonal-option"
          :class="{ 'seasonal-option-active': themeStore.currentSeason === option.value }"
          @click="themeStore.setSeasonalTheme(option.value)"
        >
          <span class="text-xl">{{ option.icon }}</span>
          <span>{{ option.label }}</span>
        </button>
      </div>
    </div> -->
  </div>
</template>

<style scoped>
.theme-option {
  @apply flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-colors;
  @apply hover:bg-gray-100 dark:hover:bg-gray-700;
  @apply text-gray-700 dark:text-gray-300;
}

.theme-option-active {
  @apply bg-primary-600/10 dark:bg-primary-600/20;
  @apply text-primary-600 dark:text-primary-400;
}

.seasonal-option {
  @apply flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors text-sm;
  @apply hover:bg-gray-100 dark:hover:bg-gray-700;
  @apply text-gray-700 dark:text-gray-300;
}

.seasonal-option-active {
  @apply bg-primary-600/10 dark:bg-primary-600/20;
  @apply text-primary-600 dark:text-primary-400;
}
</style>
