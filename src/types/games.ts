export type GameType = "memory" | "puzzle" | "riddle" | "calligraphy";

export interface CulturalGame {
  id: string;
  type: GameType;
  nom_chinois: string;
  pinyin: string;
  description: string;
  difficulte: "facile" | "moyen" | "difficile";
  duree_estimee: number; // en minutes
  points: number;
  image?: string;
  contenu: {
    memory?: {
      paires: Array<{ id: string; symbole: string; signification: string }>;
    };
    puzzle?: {
      image_complete: string;
      pieces: number;
      indice?: string;
    };
    riddle?: {
      question: string;
      reponses: string[];
      reponse_correcte: number;
      explication: string;
    };
    calligraphy?: {
      caractere: string;
      pinyin: string;
      signification: string;
      traits: number;
      ordre_traits: string[];
    };
  };
  statut: "disponible" | "verrouille" | "complete";
}
