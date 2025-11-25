<script setup lang="ts">
import { Transition } from "vue";
import ChineseLoader from "./ChineseLoader.vue";

interface Props {
  loading: boolean;
  size?: "sm" | "md" | "lg";
  text?: string;
  fullscreen?: boolean;
  delay?: number;
  dark?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: "md",
  text: "加载中...",
  fullscreen: false,
  delay: 200,
  dark: false,
});
</script>

<template>
  <div :class="{ 'min-h-screen': fullscreen }">
    <Transition
      enter-active-class="transition-opacity duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="loading"
        :class="[
          'flex items-center justify-center',
          fullscreen ? 'fixed inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50' : 'py-12',
        ]"
        :style="{ transitionDelay: `${delay}ms` }"
      >
        <ChineseLoader :size="size" :text="text" :dark="dark" />
      </div>
    </Transition>

    <div :class="{ invisible: loading }">
      <slot></slot>
    </div>
  </div>
</template>
