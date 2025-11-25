export interface CulturalTreasure {
  id: number;
  name: string;
  description: string;
  region: string;
  rarity: "common" | "rare" | "legendary";
  imageUrl: string;
  isCollected: boolean;
  category: "artifact" | "tradition" | "landmark" | "recipe";
}

export interface MiniGame {
  id: number;
  type: "memory" | "puzzle" | "calligraphy" | "riddle";
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  reward: {
    points: number;
    treasure?: CulturalTreasure;
  };
  isCompleted: boolean;
}
