<script setup lang="ts">
import { ref } from "vue";
import { useAvatar } from "../../composables/useAvatar";

const props = defineProps<{
  seed: string;
  size?: "sm" | "md" | "lg";
  level?: number;
  showLevel?: boolean;
}>();

const { getAvatarUrl } = useAvatar();
const isLoading = ref(true);
const hasError = ref(false);

const sizeClasses = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
};

const levelSizeClasses = {
  sm: "w-4 h-4 text-xs",
  md: "w-6 h-6 text-sm",
  lg: "w-8 h-8 text-base",
};

const currentSize = props.size || "md";

const handleImageLoad = () => {
  isLoading.value = false;
  hasError.value = false;
};

const handleImageError = () => {
  isLoading.value = false;
  hasError.value = true;
};
</script>

<template>
  <div class="relative inline-block">
    <!-- Loading placeholder -->
    <div
      v-if="isLoading"
      :class="[sizeClasses[currentSize], 'rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse']"
    ></div>

    <!-- Error placeholder -->
    <div
      v-else-if="hasError"
      :class="[sizeClasses[currentSize], 'rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center']"
    >
      <span class="text-red-500 dark:text-red-300 text-xs">!</span>
    </div>

    <!-- Avatar image -->
    <div :class="[sizeClasses[currentSize], 'relative overflow-hidden rounded-full bg-primary-50 dark:bg-primary-900']">
      <img
        v-show="!isLoading && !hasError"
        :src="getAvatarUrl(seed)"
        class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
        :alt="seed"
        @load="handleImageLoad"
        @error="handleImageError"
      />
    </div>

    <!-- Level badge -->
    <div
      v-if="showLevel && level"
      :class="[
        levelSizeClasses[currentSize],
        'absolute -bottom-1 -right-1 bg-primary-600 rounded-full flex items-center justify-center text-white font-medium shadow-lg',
      ]"
    >
      {{ level }}
    </div>
  </div>
</template>
