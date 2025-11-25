export interface MedicinalPlant {
  nom_chinois: string;
  pinyin: string;
  description: string;
  proprietes_medicinales: string;
  region_origine: string;
  image: string;
  saison_recolte: string;
  niveau_rarete: string;
}

export interface TraditionalGarden {
  nom_chinois: string;
  pinyin: string;
  localisation: string;
  periode_historique: string;
  style_architectural: string;
  description: string;
  points_interet: string[];
  image: string;
  statut_patrimoine: string;
}

export interface EcologicalPractice {
  nom_chinois: string;
  pinyin: string;
  description: string;
  impact_environnemental: string;
  region_origine: string;
  etat_actuel: string;
  preservation: string;
  image: string;
}
