import { defineStore } from "pinia";
import { computed, ref } from "vue";

interface DynamicReward {
  id: string;
  name: string;
  multipliers?: { days: number; bonus: number }[];
  thresholds?: { actions: number; multiplier: number }[];
}

export const useGameStore = defineStore("game", () => {
  // Système de points et niveaux
  const points = ref(0);
  const level = ref(1);
  const culturalTokens = ref(0); // Jetons culturels au lieu de paquets rouges
  const streakDays = ref(0);
  const comboMultiplier = ref(1);
  const lastActionTimestamp = ref(0);

  // Système de combos et multiplicateurs
  const activeBuffs = ref<
    {
      type: "points" | "tokens" | "exp";
      multiplier: number;
      endTime: number;
    }[]
  >([]);

  // Système de récompenses dynamiques
  const dynamicRewards = ref<DynamicReward[]>([
    {
      id: "daily_streak",
      name: "每日连续登录",
      multipliers: [
        { days: 3, bonus: 1.2 },
        { days: 7, bonus: 1.5 },
        { days: 14, bonus: 2.0 },
        { days: 30, bonus: 3.0 },
      ],
    },
    {
      id: "activity_combo",
      name: "活动连击",
      thresholds: [
        { actions: 3, multiplier: 1.2 },
        { actions: 5, multiplier: 1.5 },
        { actions: 10, multiplier: 2.0 },
      ],
    },
  ]);

  // Système de statistiques avancées
  const stats = ref({
    totalActions: 0,
    highestCombo: 0,
    perfectStreak: 0,
    regionsExplored: new Set<string>(),
    achievements: new Set<string>(),
    specialEvents: [] as { type: string; date: string; reward: number }[],
  });

  // Système social
  const followers = ref([]);
  const socialChallenges = ref([
    {
      id: "daily",
      name: "每日文化传承",
      description: "分享一个你最喜欢的传统习俗",
      reward: "文化传承者勋章",
      points: 50,
    },
    {
      id: "debate",
      name: "美食辩论赛",
      description: "为你的家乡美食争光",
      reward: "地方美食大使称号",
      points: 100,
    },
    {
      id: "team",
      name: "省际文化交流",
      description: "组织跨省文化交流活动",
      reward: "文化交流先锋勋章",
      points: 200,
    },
  ]);

  // Système de récompenses culturelles
  const rewards = ref([
    {
      id: "title_defender",
      name: "文化卫士",
      description: "成功捍卫家乡文化传统",
      cost: 1000,
      type: "title",
    },
    {
      id: "badge_master",
      name: "传统艺术大师",
      description: "在传统艺术领域的卓越贡献",
      cost: 2000,
      type: "badge",
    },
    {
      id: "exclusive_avatar",
      name: "限定文化头像框",
      description: "独特的传统文化元素头像框",
      cost: 3000,
      type: "cosmetic",
    },
  ]);

  // Système de classement régional
  const rankings = computed(() => {
    return {
      provincial: [], // 省级排名
      regional: [], // 区域排名（华北、华南等）
      national: [], // 全国排名
      cultural: [], // 文化类别排名（美食、艺术等）
    };
  });

  // Getters
  const currentMultiplier = computed(() => {
    let total = comboMultiplier.value;
    const now = Date.now();
    activeBuffs.value = activeBuffs.value.filter((buff) => buff.endTime > now);
    activeBuffs.value.forEach((buff) => {
      total *= buff.multiplier;
    });
    return total;
  });

  const nextLevelExp = computed(() => Math.floor(1000 * Math.pow(1.2, level.value)));

  // Actions
  function addPoints(basePoints: number, actionType: "quiz" | "forum" | "challenge") {
    const now = Date.now();
    const timeDiff = now - lastActionTimestamp.value;

    // Système de combo
    if (timeDiff < 300000) {
      comboMultiplier.value = Math.min(comboMultiplier.value + 0.1, 3);
    } else {
      comboMultiplier.value = 1;
    }

    const finalPoints = Math.floor(basePoints * currentMultiplier.value);
    points.value += finalPoints;
    stats.value.totalActions++;
    lastActionTimestamp.value = now;

    // utilisons actionType pour déterminer le type de récompense
    if (actionType === "challenge") {
      addBuff("points", 1.5, 300000); // 5 minutes
    }

    // Vérifier les récompenses dynamiques
    const activityReward = dynamicRewards.value.find((r) => r.id === "activity_combo");
    if (activityReward?.thresholds) {
      const threshold = activityReward.thresholds.find((t) => t.actions === stats.value.totalActions);
      if (threshold) {
        addBuff("points", threshold.multiplier, 300000); // 5 minutes
      }
    }

    updateStreak();
    checkLevelUp();
    return finalPoints;
  }

  function addBuff(type: "points" | "tokens" | "exp", multiplier: number, duration: number) {
    activeBuffs.value.push({
      type,
      multiplier,
      endTime: Date.now() + duration,
    });
  }

  function completeChallenge(pointsToAdd: number, region?: string) {
    const earnedPoints = addPoints(pointsToAdd, "challenge");

    if (region) {
      stats.value.regionsExplored.add(region);
      if (stats.value.regionsExplored.size >= 5) {
        unlockAchievement("文化探索家");
      }
    }

    // Récompenses spéciales pour les grands accomplissements
    if (pointsToAdd >= 1000) {
      addBuff("points", 2, 3600000); // Buff d'1 heure
      stats.value.specialEvents.push({
        type: "major_achievement",
        date: new Date().toISOString(),
        reward: earnedPoints,
      });
    }
  }

  function checkLevelUp() {
    const nextLevel = Math.floor(points.value / 1000) + 1;
    if (nextLevel > level.value) {
      level.value = nextLevel;
      // Récompense de niveau
      culturalTokens.value += level.value * 2;
    }
  }

  function updateStreak() {
    streakDays.value++;
    if (streakDays.value % 7 === 0) {
      // Bonus hebdomadaire
      culturalTokens.value += 3;
      // Titre spécial pour la constance
      unlockAchievement("文化传承者");
    }
  }

  function unlockAchievement(achievementName: string) {
    // Logique pour débloquer un succès
    console.log(`解锁成就: ${achievementName}`);
  }

  function defendCulture(region: string) {
    points.value += 150;
    culturalTokens.value += 2;
    stats.value.regionsExplored.add(region);
    unlockAchievement("文化守护者");
  }

  function shareStory() {
    points.value += 50;
    culturalTokens.value += 1;
  }

  return {
    points,
    level,
    culturalTokens,
    streakDays,
    comboMultiplier,
    activeBuffs,
    stats,
    dynamicRewards,
    currentMultiplier,
    nextLevelExp,
    followers,
    socialChallenges,
    rewards,
    rankings,
    completeChallenge,
    defendCulture,
    shareStory,
    addPoints,
    addBuff,
  };
});
