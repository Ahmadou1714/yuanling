<script setup lang="ts">
import { FireOutlined, ThunderboltOutlined, TrophyOutlined } from "@ant-design/icons-vue";
import { computed, onMounted, ref, watch } from "vue";
import { useGameStore } from "../../stores/gameStore";

const gameStore = useGameStore();

const showCombo = ref(false);
const showBuff = ref(false);
const animationClass = ref("");

const currentCombo = computed(() => {
  return Math.floor((gameStore.comboMultiplier - 1) * 10);
});

const activeBuffsDisplay = computed(() => {
  return gameStore.activeBuffs.map((buff) => ({
    ...buff,
    timeLeft: Math.max(0, Math.floor((buff.endTime - Date.now()) / 1000)),
    icon: buff.type === "points" ? TrophyOutlined : buff.type === "tokens" ? FireOutlined : ThunderboltOutlined,
  }));
});

watch(
  () => gameStore.comboMultiplier,
  (newVal, oldVal) => {
    if (newVal > oldVal) {
      showComboAnimation();
    }
  }
);

function showComboAnimation() {
  showCombo.value = true;
  animationClass.value = "combo-pop";
  setTimeout(() => {
    showCombo.value = false;
    animationClass.value = "";
  }, 2000);
}

onMounted(() => {
  // Vérifier les buffs actifs toutes les secondes
  setInterval(() => {
    showBuff.value = activeBuffsDisplay.value.length > 0;
  }, 1000);
});
</script>

<template>
  <div class="fixed bottom-4 left-4 z-50 space-y-4">
    <!-- Combo Counter -->
    <transition name="fade">
      <div v-if="showCombo" :class="['combo-counter', animationClass]">
        <div
          class="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-red-500 text-white px-4 py-2 rounded-full shadow-lg"
        >
          <FireOutlined class="text-xl animate-bounce" />
          <span class="font-bold">{{ currentCombo }}连击!</span>
        </div>
      </div>
    </transition>

    <!-- Active Buffs -->
    <transition name="fade">
      <div v-if="showBuff" class="buffs-container space-y-2">
        <div
          v-for="buff in activeBuffsDisplay"
          :key="buff.endTime"
          class="buff-item flex items-center space-x-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg"
        >
          <component :is="buff.icon" class="text-primary-600" />
          <span class="text-sm font-medium">
            {{ buff.multiplier }}x {{ buff.type === "points" ? "积分" : buff.type === "tokens" ? "代币" : "经验" }}
          </span>
          <span class="text-xs text-gray-500">{{ buff.timeLeft }}s</span>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.combo-counter {
  transform: scale(0);
  opacity: 0;
}

.combo-pop {
  animation: popIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
}

@keyframes popIn {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  70% {
    transform: scale(1.2);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.buff-item {
  animation: slideIn 0.3s ease-out forwards;
}

@keyframes slideIn {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>
