import { defineStore } from "pinia";
import { ref } from "vue";
import type { QuizType } from "./quizStore";

interface QuizStats {
  totalQuizzes: number;
  correctAnswers: number;
  totalQuestions: number;
  bestStreak: number;
  categoryStats: Record<
    QuizType,
    {
      completed: number;
      correctAnswers: number;
      totalQuestions: number;
    }
  >;
}

export const useQuizStatsStore = defineStore("quizStats", () => {
  const stats = ref<QuizStats>({
    totalQuizzes: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    bestStreak: 0,
    categoryStats: {
      food: { completed: 0, correctAnswers: 0, totalQuestions: 0 },
      history: { completed: 0, correctAnswers: 0, totalQuestions: 0 },
      traditions: { completed: 0, correctAnswers: 0, totalQuestions: 0 },
      arts: { completed: 0, correctAnswers: 0, totalQuestions: 0 },
    },
  });

  const currentStreak = ref(0);

  function updateStats(type: QuizType, correctAnswers: number, totalQuestions: number) {
    // Mise à jour des statistiques globales
    stats.value.totalQuizzes++;
    stats.value.correctAnswers += correctAnswers;
    stats.value.totalQuestions += totalQuestions;

    // Mise à jour des statistiques par catégorie
    stats.value.categoryStats[type].completed++;
    stats.value.categoryStats[type].correctAnswers += correctAnswers;
    stats.value.categoryStats[type].totalQuestions += totalQuestions;

    // Mise à jour de la série
    if (correctAnswers === totalQuestions) {
      currentStreak.value++;
      if (currentStreak.value > stats.value.bestStreak) {
        stats.value.bestStreak = currentStreak.value;
      }
    } else {
      currentStreak.value = 0;
    }
  }

  function getAccuracy(type?: QuizType): number {
    if (type) {
      const catStats = stats.value.categoryStats[type];
      return catStats.totalQuestions > 0 ? (catStats.correctAnswers / catStats.totalQuestions) * 100 : 0;
    }
    return stats.value.totalQuestions > 0 ? (stats.value.correctAnswers / stats.value.totalQuestions) * 100 : 0;
  }

  return {
    stats,
    currentStreak,
    updateStats,
    getAccuracy,
  };
});
