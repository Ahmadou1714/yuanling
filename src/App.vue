<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { RouterView, useRoute } from "vue-router";
import LoadingWrapper from "./components/common/LoadingWrapper.vue";
import RewardsOverlay from "./components/common/RewardsOverlay.vue";
import ThemeSelector from "./components/common/ThemeSelector.vue";
import TheFooter from "./components/layout/TheFooter.vue";
import TheHeader from "./components/layout/TheHeader.vue";
import { useThemeStore } from "./stores/themeStore";

type TransitionHook = (el: Element) => void;

interface RouteMeta {
  transition?: string;
  beforeEnter?: TransitionHook;
  afterLeave?: TransitionHook;
}

const isLoading = ref(false);
const showThemeSelector = ref(false);
const route = useRoute();
const themeStore = useThemeStore();

// Initialiser le thème
onMounted(() => {
  themeStore.init();
});

// Simuler un chargement lors des changements de route
watch(
  () => route.path,
  () => {
    isLoading.value = true;
    setTimeout(() => {
      isLoading.value = false;
    }, 800);
  }
);

function toggleThemeSelector(event: Event) {
  event.stopPropagation();
  showThemeSelector.value = !showThemeSelector.value;
}

function handleClickOutside(event: Event) {
  // Vérifier si le clic vient du bouton de thème
  const target = event.target as HTMLElement;
  if (!target.closest(".theme-toggle-btn")) {
    showThemeSelector.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen bg-background text-text transition-colors duration-200">
    <TheHeader />
    <main class="container mx-auto px-4 py-8">
      <LoadingWrapper :loading="isLoading" fullscreen text="页面加载中..." :dark="themeStore.isDarkMode">
        <RouterView v-slot="{ Component, route }">
          <transition
            :name="(route.meta as RouteMeta)?.transition || 'fade'"
            mode="out-in"
            @before-enter="(route.meta as RouteMeta)?.beforeEnter"
            @after-leave="(route.meta as RouteMeta)?.afterLeave"
          >
            <component :is="Component" :key="route.path" />
          </transition>
        </RouterView>
      </LoadingWrapper>
    </main>
    <TheFooter />
    <RewardsOverlay />

    <!-- Bouton flottant pour le sélecteur de thème -->
    <div class="fixed bottom-4 right-4">
      <button
        class="theme-toggle-btn p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow"
        @click="toggleThemeSelector"
      >
        <span class="text-xl">{{ themeStore.isDarkMode ? "🌙" : "🌞" }}</span>
      </button>

      <!-- Panneau du sélecteur de thème -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="transform translate-y-4 opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform translate-y-4 opacity-0"
      >
        <div
          v-if="showThemeSelector"
          class="absolute bottom-16 right-0 z-50"
          v-click-outside="handleClickOutside"
          @click.stop
        >
          <ThemeSelector />
        </div>
      </Transition>
    </div>
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-right-enter-active,
.slide-right-leave-active,
.slide-left-enter-active,
.slide-left-leave-active {
  transition: transform 0.3s ease-in-out;
}

.slide-right-enter-from {
  transform: translateX(-100%);
}

.slide-right-leave-to {
  transform: translateX(100%);
}

.slide-left-enter-from {
  transform: translateX(100%);
}

.slide-left-leave-to {
  transform: translateX(-100%);
}

.scale-enter-active,
.scale-leave-active {
  transition: transform 0.3s ease-in-out;
}

.scale-enter-from,
.scale-leave-to {
  transform: scale(0.95);
  opacity: 0;
}

/* Animation pour les achievements */
@keyframes achievement-unlock {
  0% {
    transform: translateY(100%);
    opacity: 0;
  }
  10% {
    transform: translateY(0);
    opacity: 1;
  }
  90% {
    transform: translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateY(-100%);
    opacity: 0;
  }
}

.achievement-notification {
  animation: achievement-unlock 4s ease-in-out forwards;
}

/* Effet de particules pour les récompenses */
@keyframes particle-explosion {
  0% {
    transform: translate(0, 0);
    opacity: 1;
  }
  100% {
    transform: translate(var(--x), var(--y));
    opacity: 0;
  }
}

.particle {
  position: absolute;
  pointer-events: none;
  animation: particle-explosion 1s ease-out forwards;
}

/* Variables CSS pour les couleurs du thème */
:root {
  --color-primary: #e11d48;
  --color-secondary: #be123c;
  --color-accent: #fb7185;
  --color-background: #ffffff;
  --color-text: #111827;
}

.dark {
  --color-background: #111827;
  --color-text: #f9fafb;
}

/* Classes d'utilité pour les couleurs du thème */
.bg-background {
  background-color: var(--color-background);
}

.text-text {
  color: var(--color-text);
}

.bg-primary {
  background-color: var(--color-primary);
}

.text-primary {
  color: var(--color-primary);
}

/* Animation du bouton de thème */
.theme-toggle-btn {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}
</style>
