import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { QuizType } from "./quizStore";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  type: "expert" | "master" | "champion" | "streak" | "weekly";
  requirement: number;
  progress: number;
  unlocked: boolean;
  category?: QuizType;
  icon: string;
}

export const useAchievementsStore = defineStore("achievements", () => {
  const achievements = ref<Achievement[]>([
    {
      id: "perfect_master",
      name: "完美大师",
      description: "获得10次满分",
      type: "master",
      requirement: 10,
      progress: 0,
      unlocked: false,
      icon: "🏆",
    },
    {
      id: "food_expert",
      name: "美食专家",
      description: "完成20次美食知识问答",
      type: "expert",
      requirement: 20,
      progress: 0,
      unlocked: false,
      category: "food",
      icon: "🍜",
    },
    {
      id: "culture_sage",
      name: "文化智者",
      description: "总答题正确率达到90%",
      type: "champion",
      requirement: 90,
      progress: 0,
      unlocked: false,
      icon: "📚",
    },
    {
      id: "streak_master",
      name: "连胜王者",
      description: "达成15次连续满分",
      type: "streak",
      requirement: 15,
      progress: 0,
      unlocked: false,
      icon: "🔥",
    },
  ]);

  const weeklyChallenge = ref({
    id: "weekly_1",
    name: "本周挑战",
    description: "完成10次问答并保持80%正确率",
    type: "weekly" as const,
    requirement: 10,
    progress: 0,
    unlocked: false,
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 jours à partir de maintenant
    reward: {
      points: 500,
      badge: {
        type: "champion" as const,
        name: "周度冠军",
      },
    },
  });

  const unlockedAchievements = computed(() => achievements.value.filter((a) => a.unlocked));

  const latestAchievements = computed(() =>
    achievements.value
      .filter((a) => a.unlocked)
      .sort((a, b) => b.progress - a.progress)
      .slice(0, 3)
  );

  function updateProgress(type: QuizType, score: number, total: number) {
    // Mise à jour des succès généraux
    achievements.value.forEach((achievement) => {
      if (achievement.unlocked) return;

      if (achievement.id === "perfect_master" && score === total) {
        achievement.progress++;
      } else if (achievement.id === "streak_master" && score === total) {
        achievement.progress++;
      } else if (achievement.type === "expert" && achievement.category === type) {
        achievement.progress++;
      }

      // Vérification du déblocage
      if (achievement.progress >= achievement.requirement) {
        achievement.unlocked = true;
      }
    });

    // Mise à jour du défi hebdomadaire
    if (!weeklyChallenge.value.unlocked) {
      weeklyChallenge.value.progress++;
      if (weeklyChallenge.value.progress >= weeklyChallenge.value.requirement) {
        weeklyChallenge.value.unlocked = true;
      }
    }
  }

  function resetWeeklyChallenge() {
    weeklyChallenge.value = {
      ...weeklyChallenge.value,
      progress: 0,
      unlocked: false,
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    };
  }

  return {
    achievements,
    weeklyChallenge,
    unlockedAchievements,
    latestAchievements,
    updateProgress,
    resetWeeklyChallenge,
  };
});
