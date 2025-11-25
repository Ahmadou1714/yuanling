<script setup lang="ts">
interface Props {
  size?: "sm" | "md" | "lg";
  text?: string;
  dark?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: "md",
  text: "加载中...",
  dark: false,
});

const sizeClasses = {
  sm: "w-16 h-16",
  md: "w-24 h-24",
  lg: "w-32 h-32",
};

const textSizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};
</script>

<template>
  <div class="flex flex-col items-center justify-center">
    <!-- Loader principal -->
    <div :class="[sizeClasses[size], 'relative']">
      <!-- Cercle extérieur avec motifs chinois -->
      <div
        :class="[
          sizeClasses[size],
          'absolute inset-0 border-4 rounded-full',
          dark ? 'border-red-400/20 dark:border-red-600/20' : 'border-red-600/20',
        ]"
      >
        <div class="absolute inset-0 chinese-pattern"></div>
      </div>

      <!-- Cercle rotatif -->
      <div
        :class="[
          sizeClasses[size],
          'absolute inset-0 border-4 border-t-transparent rounded-full animate-spin',
          dark ? 'border-red-400 dark:border-red-600' : 'border-red-600',
        ]"
      ></div>

      <!-- Symbole du double bonheur au centre -->
      <div
        class="absolute inset-0 flex items-center justify-center transform -rotate-45 animate-pulse"
        :class="[dark ? 'text-red-400 dark:text-red-600' : 'text-red-600']"
      >
        <span class="text-2xl font-bold">囍</span>
      </div>
    </div>

    <!-- Texte de chargement -->
    <div
      :class="[
        textSizeClasses[size],
        'mt-4 font-medium tracking-wider animate-pulse',
        dark ? 'text-gray-600 dark:text-gray-300' : 'text-gray-800',
      ]"
    >
      {{ text }}
    </div>
  </div>
</template>

<style scoped>
.chinese-pattern {
  background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23EF4444' fill-opacity='0.1' fill-rule='evenodd'%3E%3Cpath d='M0 20L20 0l20 20-20 20z'/%3E%3C/g%3E%3C/svg%3E");
  animation: patternRotate 30s linear infinite;
}

@keyframes patternRotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
