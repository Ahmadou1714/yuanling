<script setup lang="ts">
import { CoffeeOutlined, CrownOutlined, FireOutlined, TeamOutlined, TrophyOutlined } from "@ant-design/icons-vue";

interface Props {
  type: "expert" | "master" | "champion" | "team" | "streak";
  name: string;
}

const props = defineProps<Props>();

const icons = {
  expert: CoffeeOutlined,
  master: CrownOutlined,
  champion: TrophyOutlined,
  team: TeamOutlined,
  streak: FireOutlined,
};

const badgeColors = {
  expert: {
    bg: "bg-blue-100 dark:bg-blue-900/20",
    text: "text-blue-800 dark:text-blue-400",
    border: "border-blue-200 dark:border-blue-800",
  },
  master: {
    bg: "bg-purple-100 dark:bg-purple-900/20",
    text: "text-purple-800 dark:text-purple-400",
    border: "border-purple-200 dark:border-purple-800",
  },
  champion: {
    bg: "bg-amber-100 dark:bg-amber-900/20",
    text: "text-amber-800 dark:text-amber-400",
    border: "border-amber-200 dark:border-amber-800",
  },
  team: {
    bg: "bg-blue-100 dark:bg-blue-900/20",
    text: "text-blue-800 dark:text-blue-400",
    border: "border-blue-200 dark:border-blue-800",
  },
  streak: {
    bg: "bg-orange-100 dark:bg-orange-900/20",
    text: "text-orange-800 dark:text-orange-400",
    border: "border-orange-200 dark:border-orange-800",
  },
};
</script>

<template>
  <div
    class="inline-flex items-center px-3 py-1 rounded-full border"
    :class="[badgeColors[type].bg, badgeColors[type].text, badgeColors[type].border]"
  >
    <component :is="icons[type]" class="text-sm" />
    <span class="text-sm font-medium">{{ name }}</span>
  </div>
</template>

<style scoped>
.inline-flex {
  backdrop-filter: blur(8px);
  transition: all 0.3s ease;
}

.inline-flex:hover {
  transform: scale(1.05);
}
</style>
