<script setup lang="ts">
import { ref } from "vue";
import ChineseBadge from "../components/common/ChineseBadge.vue";
import ChinesePlaceholder from "../components/common/ChinesePlaceholder.vue";
import AchievementsPanel from "../components/quiz/AchievementsPanel.vue";
import { useAchievementsStore } from "../stores/achievementsStore";
import { useGameStore } from "../stores/gameStore";
import { useQuizStatsStore } from "../stores/quizStatsStore";
import { useQuizStore, type QuizType } from "../stores/quizStore";

const quizStore = useQuizStore();
const gameStore = useGameStore();
const quizStatsStore = useQuizStatsStore();
const achievementsStore = useAchievementsStore();

const showReward = ref(false);
const earnedReward = ref({
  type: "expert" as const,
  name: "",
  points: 0,
});

const quizTypes: { type: QuizType; title: string; description: string }[] = [
  {
    type: "food",
    title: "美食知识",
    description: "测试你对中国各地美食文化的了解",
  },
  {
    type: "traditions",
    title: "传统习俗",
    description: "探索中国传统节日和民间习俗",
  },
  {
    type: "arts",
    title: "文化艺术",
    description: "了解中国传统艺术和表演形式",
  },
  {
    type: "history",
    title: "历史文化",
    description: "考验你对中国历史文化的认知",
  },
];

const selectedType = ref<QuizType | null>(null);

function startQuiz(type: QuizType) {
  selectedType.value = type;
  quizStore.startQuiz(type);
}

function handleAnswer(index: number) {
  if (quizStore.showExplanation) return;
  quizStore.submitAnswer(index);
  if (quizStore.quizCompleted) {
    completeQuiz();
  }
}

function restartQuiz() {
  quizStore.resetQuiz();
  selectedType.value = null;
}

function completeQuiz() {
  const score = quizStore.score;
  const points = score * 50;
  gameStore.completeChallenge(points);

  // Mise à jour des statistiques
  quizStatsStore.updateStats(selectedType.value!, score, 3);

  // Mise à jour des succès
  achievementsStore.updateProgress(selectedType.value!, score, 3);

  if (score === 3) {
    earnedReward.value = {
      type: "expert",
      name: `${selectedType.value}专家`,
      points: points,
    };
    showReward.value = true;
  }
}
</script>

<template>
  <div class="container mx-auto px-4 py-8 space-y-8">
    <header class="text-center mb-12">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">文化知识问答</h1>
      <p class="text-gray-600 dark:text-gray-300">通过趣味问答，深入了解中国文化的方方面面</p>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Quiz content (left) -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Quiz Stats -->
        <div v-if="!selectedType" class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div
            class="bg-white dark:bg-gray-800 rounded-xl p-6 text-center transform hover:scale-105 transition-transform"
          >
            <div class="text-2xl font-bold text-primary-600">{{ quizStatsStore.stats.totalQuizzes }}</div>
            <div class="text-sm text-gray-600 dark:text-gray-400">已完成问答</div>
          </div>
          <div
            class="bg-white dark:bg-gray-800 rounded-xl p-6 text-center transform hover:scale-105 transition-transform"
          >
            <div class="text-2xl font-bold text-green-600">{{ quizStatsStore.getAccuracy().toFixed(1) }}%</div>
            <div class="text-sm text-gray-600 dark:text-gray-400">正确率</div>
          </div>
          <div
            class="bg-white dark:bg-gray-800 rounded-xl p-6 text-center transform hover:scale-105 transition-transform"
          >
            <div class="text-2xl font-bold text-yellow-600">{{ quizStatsStore.currentStreak }}</div>
            <div class="text-sm text-gray-600 dark:text-gray-400">当前连胜</div>
          </div>
          <div
            class="bg-white dark:bg-gray-800 rounded-xl p-6 text-center transform hover:scale-105 transition-transform"
          >
            <div class="text-2xl font-bold text-red-600">{{ quizStatsStore.stats.bestStreak }}</div>
            <div class="text-sm text-gray-600 dark:text-gray-400">最佳连胜</div>
          </div>
        </div>

        <!-- Quiz Type Selection -->
        <div v-if="!selectedType" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="quizType in quizTypes"
            :key="quizType.type"
            class="bg-white dark:bg-gray-800 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            @click="startQuiz(quizType.type)"
          >
            <div class="flex items-start space-x-4">
              <div class="w-16 h-16 flex-shrink-0 overflow-hidden rounded-lg">
                <ChinesePlaceholder
                  :type="quizType.type === 'food' ? 'food' : 'culture'"
                  size="sm"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ quizType.title }}</h3>
                <p class="text-gray-600 dark:text-gray-400">{{ quizType.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Quiz Questions -->
        <transition name="quiz-slide" mode="out-in">
          <div v-if="quizStore.currentQuestion && !quizStore.quizCompleted" class="max-w-2xl mx-auto">
            <!-- Progress Bar -->
            <div class="mb-6">
              <div class="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  class="h-full bg-primary-600 transition-all duration-500"
                  :style="{ width: quizStore.progress + '%' }"
                ></div>
              </div>
              <div class="flex justify-between mt-2">
                <span class="text-sm text-gray-500">问题 {{ quizStore.currentQuestionIndex + 1 }}/{{ 3 }}</span>
                <button class="text-primary-600 hover:text-primary-700" @click="restartQuiz">退出问答</button>
              </div>
            </div>
            <div class="space-y-4">
              <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">
                {{ quizStore.currentQuestion.question }}
              </h2>
              <div class="space-y-4">
                <button
                  v-for="(option, index) in quizStore.currentQuestion.options"
                  :key="index"
                  class="w-full text-left p-4 rounded-lg border-2 transition-all duration-300"
                  :class="[
                    quizStore.showExplanation
                      ? index === quizStore.currentQuestion.correctAnswer
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : quizStore.userAnswers[quizStore.currentQuestionIndex] === index
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                        : 'border-gray-200 dark:border-gray-700'
                      : 'border-gray-200 dark:border-gray-700 hover:border-primary-600 dark:hover:border-primary-600',
                  ]"
                  @click="handleAnswer(index)"
                  :disabled="quizStore.showExplanation"
                >
                  {{ option }}
                </button>
              </div>
              <!-- Explanation -->
              <div
                v-if="quizStore.showExplanation"
                class="mt-6 p-4 rounded-lg"
                :class="[
                  quizStore.lastAnswerCorrect ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20',
                ]"
              >
                <p
                  class="text-sm font-medium mb-2"
                  :class="[
                    quizStore.lastAnswerCorrect
                      ? 'text-green-700 dark:text-green-300'
                      : 'text-red-700 dark:text-red-300',
                  ]"
                >
                  {{ quizStore.lastAnswerCorrect ? "回答正确！" : "回答错误" }}
                </p>
                <p class="text-gray-600 dark:text-gray-300">
                  {{ quizStore.currentQuestion.explanation }}
                </p>
              </div>
            </div>
          </div>
        </transition>

        <!-- Quiz Completed -->
        <div v-if="quizStore.quizCompleted" class="max-w-2xl mx-auto">
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 text-center">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">问答完成！</h2>
            <p class="text-xl mb-6">
              你的得分：<span class="text-primary-600 font-bold">{{ quizStore.score }}/3</span>
            </p>

            <div v-if="showReward" class="my-8 space-y-4">
              <p class="text-lg text-gray-600 dark:text-gray-300">恭喜获得：</p>
              <div class="flex justify-center">
                <ChineseBadge :type="earnedReward.type" :name="earnedReward.name" />
              </div>
              <p class="text-primary-600 font-bold">+{{ earnedReward.points }} 积分</p>
            </div>

            <button class="btn-primary" @click="restartQuiz">重新开始</button>
          </div>
        </div>

        <!-- Category Stats in Quiz Results -->
        <transition name="quiz-fade">
          <div v-if="quizStore.quizCompleted && selectedType" class="max-w-2xl mx-auto mt-6">
            <div class="bg-white dark:bg-gray-800 rounded-xl p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">分类统计</h3>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span class="text-gray-600 dark:text-gray-300">完成次数</span>
                  <span class="font-medium">{{ quizStatsStore.stats.categoryStats[selectedType].completed }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-gray-600 dark:text-gray-300">平均正确率</span>
                  <span class="font-medium">{{ quizStatsStore.getAccuracy(selectedType).toFixed(1) }}%</span>
                </div>
              </div>
            </div>
          </div>
        </transition>
      </div>

      <!-- Achievements panel (right) -->
      <div class="lg:col-span-1">
        <AchievementsPanel />
      </div>
    </div>
  </div>
</template>

<style scoped>
.transform {
  transition: transform 0.3s ease-in-out;
}

.transform:hover {
  transform: scale(1.05);
}

@keyframes celebrate {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.celebrate {
  animation: celebrate 0.5s ease-in-out;
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-5px);
  }
  75% {
    transform: translateX(5px);
  }
}

.shake {
  animation: shake 0.5s ease-in-out;
}
</style>
