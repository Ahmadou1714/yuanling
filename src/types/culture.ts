export interface TraditionalArt {
  nom_chinois: string;
  pinyin: string;
  categorie: "书法" | "国画" | "戏曲" | "音乐" | "舞蹈";
  description: string;
  histoire: string;
  techniques: string[];
  maitres_celebres: string[];
  image: string;
  statut: "活跃" | "濒危" | "复兴中";
}

export interface Festival {
  nom_chinois: string;
  pinyin: string;
  date: string; // Format : "MM-DD" ou période
  description: string;
  origine: string;
  activites: string[];
  symboles: string[];
  image: string;
  region: string;
}

export interface Artisanat {
  nom_chinois: string;
  pinyin: string;
  categorie: "陶瓷" | "刺绣" | "木雕" | "漆器" | "织锦" | "其他";
  description: string;
  region_origine: string;
  materiaux: string[];
  techniques: string[];
  image: string;
  statut_patrimoine: "世界非物质文化遗产" | "国家级非物质文化遗产" | "省级非物质文化遗产" | "其他";
}
