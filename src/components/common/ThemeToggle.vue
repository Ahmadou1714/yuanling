<script setup lang="ts">
import { useThemeStore } from "@/stores/themeStore";
import { ref } from "vue";
import ThemeSelector from "./ThemeSelector.vue";

const themeStore = useThemeStore();
const showSelector = ref(false);

function toggleSelector(event: Event) {
  event.stopPropagation();
  showSelector.value = !showSelector.value;
}

function handleClickOutside() {
  showSelector.value = false;
}
</script>

<template>
  <div class="relative">
    <button
      class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      @click="toggleSelector"
      aria-label="Toggle theme"
    >
      <span class="text-xl">{{ themeStore.isDarkMode ? "🌙" : "🌞" }}</span>
    </button>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <ThemeSelector v-if="showSelector" v-click-outside="handleClickOutside" class="absolute right-0 top-12 z-50" />
    </Transition>
  </div>
</template>
