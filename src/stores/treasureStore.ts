import { defineStore } from "pinia";
import { computed, ref } from "vue";

export interface TreasureCollection {
  id: string;
  name: string;
  region: string;
  description: string;
  progress: number;
  total: number;
  rewards: {
    points: number;
    badge?: {
      type: "expert" | "master" | "champion";
      name: string;
    };
  };
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  type: "collection" | "game" | "social";
  reward: {
    points: number;
    treasure?: {
      id: string;
      rarity: "common" | "rare" | "legendary";
    };
  };
  expiresAt: Date;
  isCompleted: boolean;
}

export interface MultiplayerGame {
  id: string;
  type: "memory" | "puzzle" | "riddle";
  title: string;
  maxPlayers: number;
  currentPlayers: number;
  status: "waiting" | "playing" | "finished";
  reward: {
    points: number;
    treasure?: string;
  };
}

export const useTreasureStore = defineStore("treasure", () => {
  // État
  const collections = ref<TreasureCollection[]>([
    {
      id: "sichuan_cuisine",
      name: "川菜珍品",
      region: "四川",
      description: "收集四川地区特色美食和烹饪技巧",
      progress: 2,
      total: 10,
      rewards: {
        points: 500,
        badge: {
          type: "expert",
          name: "川菜大师",
        },
      },
    },
    {
      id: "jiangnan_culture",
      name: "江南文化",
      region: "江南",
      description: "探索江南地区的文化艺术",
      progress: 1,
      total: 8,
      rewards: {
        points: 400,
        badge: {
          type: "master",
          name: "文化传承者",
        },
      },
    },
  ]);

  const dailyChallenges = ref<DailyChallenge[]>([
    {
      id: "daily_1",
      title: "寻找传统美食",
      description: "收集3个不同地区的美食配方",
      type: "collection",
      reward: {
        points: 100,
        treasure: {
          id: "rare_recipe",
          rarity: "rare",
        },
      },
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      isCompleted: false,
    },
  ]);

  const multiplayerGames = ref<MultiplayerGame[]>([
    {
      id: "game_1",
      type: "memory",
      title: "中国传统节日配对",
      maxPlayers: 4,
      currentPlayers: 1,
      status: "waiting",
      reward: {
        points: 200,
        treasure: "festival_scroll",
      },
    },
  ]);

  // Getters
  const completedCollections = computed(() => collections.value.filter((c) => c.progress === c.total));

  const availableChallenges = computed(() =>
    dailyChallenges.value.filter((c) => new Date(c.expiresAt) > new Date() && !c.isCompleted)
  );

  const activeGames = computed(() => multiplayerGames.value.filter((g) => g.status === "waiting"));

  // Actions
  function addToCollection(collectionId: string) {
    const collection = collections.value.find((c) => c.id === collectionId);
    if (collection && collection.progress < collection.total) {
      collection.progress++;

      // Vérifier si la collection est complétée
      if (collection.progress === collection.total) {
        // Attribuer les récompenses
        return {
          completed: true,
          rewards: collection.rewards,
        };
      }
    }
    return { completed: false };
  }

  function completeChallenge(challengeId: string) {
    const challenge = dailyChallenges.value.find((c) => c.id === challengeId);
    if (challenge && !challenge.isCompleted) {
      challenge.isCompleted = true;
      return challenge.reward;
    }
    return null;
  }

  function joinGame(gameId: string) {
    const game = multiplayerGames.value.find((g) => g.id === gameId);
    if (game && game.status === "waiting" && game.currentPlayers < game.maxPlayers) {
      game.currentPlayers++;
      if (game.currentPlayers === game.maxPlayers) {
        game.status = "playing";
      }
      return true;
    }
    return false;
  }

  return {
    collections,
    dailyChallenges,
    multiplayerGames,
    completedCollections,
    availableChallenges,
    activeGames,
    addToCollection,
    completeChallenge,
    joinGame,
  };
});
