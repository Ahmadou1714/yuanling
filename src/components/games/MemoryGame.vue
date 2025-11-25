<script setup lang="ts">
import { computed, ref } from "vue";
import { useGamesStore } from "../../stores/gamesStore";

const props = defineProps<{
  gameId: string;
}>();

const gamesStore = useGamesStore();
const game = computed(() => gamesStore.games.find((g) => g.id === props.gameId));

const cards = ref<
  Array<{ id: string; symbole: string; signification: string; isFlipped: boolean; isMatched: boolean }>
>([]);
const score = ref(0);
const firstCard = ref<number | null>(null);
const secondCard = ref<number | null>(null);
const isLocked = ref(false);

function initializeGame() {
  if (!game.value?.contenu.memory) return;

  const pairs = game.value.contenu.memory.paires;
  cards.value = [
    ...pairs.map((p) => ({ ...p, isFlipped: false, isMatched: false })),
    ...pairs.map((p) => ({ ...p, isFlipped: false, isMatched: false })),
  ].sort(() => Math.random() - 0.5);
}

function flipCard(index: number) {
  if (isLocked.value || cards.value[index].isFlipped || cards.value[index].isMatched) return;

  if (firstCard.value === null) {
    firstCard.value = index;
    cards.value[index].isFlipped = true;
  } else if (secondCard.value === null) {
    secondCard.value = index;
    cards.value[index].isFlipped = true;
    checkMatch();
  }
}

async function checkMatch() {
  if (firstCard.value === null || secondCard.value === null) return;

  isLocked.value = true;

  const card1 = cards.value[firstCard.value];
  const card2 = cards.value[secondCard.value];

  if (card1.id === card2.id) {
    card1.isMatched = true;
    card2.isMatched = true;
    score.value += 10;

    if (cards.value.every((card) => card.isMatched)) {
      gamesStore.updateGameStatus(props.gameId, "complete");
    }
  } else {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    card1.isFlipped = false;
    card2.isFlipped = false;
  }

  firstCard.value = null;
  secondCard.value = null;
  isLocked.value = false;
}

initializeGame();
</script>

<template>
  <div class="max-w-4xl mx-auto p-4">
    <div class="text-center mb-8">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">{{ game?.nom_chinois }}</h2>
      <p class="text-gray-600 dark:text-gray-300">{{ game?.description }}</p>
      <div class="mt-4 text-lg font-medium text-primary-600">得分: {{ score }}</div>
    </div>

    <div class="grid grid-cols-4 gap-4">
      <button
        v-for="(card, index) in cards"
        :key="index"
        class="aspect-square rounded-lg transition-all duration-300 transform"
        :class="{
          'bg-primary-600 text-white': !card.isFlipped && !card.isMatched,
          'bg-green-100 dark:bg-green-900': card.isMatched,
          'rotate-y-180': card.isFlipped,
        }"
        @click="flipCard(index)"
      >
        <div class="flex items-center justify-center h-full text-2xl">
          <template v-if="card.isFlipped || card.isMatched">
            <div class="flex flex-col items-center">
              <span class="text-3xl mb-2">{{ card.symbole }}</span>
              <span class="text-sm">{{ card.signification }}</span>
            </div>
          </template>
          <template v-else>
            <span>？</span>
          </template>
        </div>
      </button>
    </div>
  </div>
</template>

<style scoped>
.rotate-y-180 {
  transform: rotateY(180deg);
}

button {
  perspective: 1000px;
  transform-style: preserve-3d;
}
</style>
