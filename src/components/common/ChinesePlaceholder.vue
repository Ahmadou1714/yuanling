<script setup lang="ts">
import { CoffeeOutlined, CrownOutlined, RedEnvelopeOutlined } from "@ant-design/icons-vue";

const props = defineProps<{
  type?: "food" | "culture" | "challenge";
  size?: "xs" | "sm" | "md" | "lg";
}>();

const sizeClasses = {
  xs: "h-20",
  sm: "h-24",
  md: "h-32",
  lg: "h-48",
};

const icons = {
  food: CoffeeOutlined,
  culture: CrownOutlined,
  challenge: RedEnvelopeOutlined,
};

const currentSize = props.size || "md";
const currentType = props.type || "food";

const patterns = ["M0 0h4v4H0V0z", "M4 4h4v4H4V4z", "M8 8h4v4H8V8z", "M12 12h4v4h-4v-4z"];
</script>

<template>
  <div
    :class="[
      'relative overflow-hidden bg-gradient-to-br from-red-50 to-red-100 dark:from-gray-800 dark:to-gray-900',
      sizeClasses[currentSize],
    ]"
  >
    <!-- Motif chinois traditionnel -->
    <svg class="absolute inset-0 w-full h-full opacity-10 dark:opacity-20" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="chinese-pattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
          <path v-for="(d, i) in patterns" :key="i" :d="d" class="fill-current text-red-900 dark:text-red-500" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#chinese-pattern)" />
    </svg>

    <!-- Icône centrale -->
    <div class="absolute inset-0 flex items-center justify-center">
      <component :is="icons[currentType]" class="text-4xl md:text-6xl text-red-600 dark:text-red-400" />
    </div>
  </div>
</template>
