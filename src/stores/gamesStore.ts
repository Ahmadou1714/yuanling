import { defineStore } from "pinia";
import { ref } from "vue";
import type { CulturalGame } from "../types/games";

export const useGamesStore = defineStore("games", () => {
  const games = ref<CulturalGame[]>([
    {
      id: "memory-1",
      type: "memory",
      nom_chinois: "传统符号记忆",
      pinyin: "Chuántǒng Fúhào Jìyì",
      description: "通过配对传统符号及其含义来测试您的记忆力",
      difficulte: "facile",
      duree_estimee: 5,
      points: 100,
      contenu: {
        memory: {
          paires: [
            { id: "1", symbole: "福", signification: "bonheur" },
            { id: "2", symbole: "寿", signification: "longévité" },
            { id: "3", symbole: "喜", signification: "joie" },
            { id: "4", symbole: "财", signification: "richesse" },
          ],
        },
      },
      statut: "disponible",
    },
    {
      id: "puzzle-1",
      type: "puzzle",
      nom_chinois: "长城拼图",
      pinyin: "Chángchéng Pīntú",
      description: "重建长城的壮丽景色",
      difficulte: "moyen",
      duree_estimee: 10,
      points: 150,
      image: "/images/games/great-wall.jpg",
      contenu: {
        puzzle: {
          image_complete: "/images/games/great-wall.jpg",
          pieces: 16,
          indice: "注意城墙的走向",
        },
      },
      statut: "disponible",
    },
    {
      id: "calligraphy-1",
      type: "calligraphy",
      nom_chinois: "书法练习",
      pinyin: "Shūfǎ Liànxí",
      description: "学习书写基本汉字",
      difficulte: "facile",
      duree_estimee: 8,
      points: 120,
      contenu: {
        calligraphy: {
          caractere: "永",
          pinyin: "yǒng",
          signification: "éternité",
          traits: 5,
          ordre_traits: ["横", "竖", "横", "撇", "捺"],
        },
      },
      statut: "disponible",
    },
  ]);

  // Getters
  const getAvailableGames = () => {
    return games.value.filter((game) => game.statut === "disponible");
  };

  const getGamesByType = (type: CulturalGame["type"]) => {
    return games.value.filter((game) => game.type === type);
  };

  // Actions
  const updateGameStatus = (gameId: string, newStatus: CulturalGame["statut"]) => {
    const game = games.value.find((g) => g.id === gameId);
    if (game) {
      game.statut = newStatus;
    }
  };

  const addGame = (game: CulturalGame) => {
    games.value.push(game);
  };

  return {
    games,
    getAvailableGames,
    getGamesByType,
    updateGameStatus,
    addGame,
  };
});
