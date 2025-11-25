import { defineStore } from "pinia";
import { ref } from "vue";
import type { Artisanat, Festival, TraditionalArt } from "../types/culture";

export const useCultureStore = defineStore("culture", () => {
  // État
  const traditionalArts = ref<TraditionalArt[]>([
    {
      nom_chinois: "书法",
      pinyin: "Shū Fǎ",
      categorie: "书法",
      description: "书法是中国特有的一种艺术形式，通过笔墨的运用展现汉字的美感。",
      histoire: "书法艺术起源于甲骨文，经历了数千年的发展，形成了多种字体和流派。",
      techniques: ["永字八法", "笔法", "结构", "章法"],
      maitres_celebres: ["王羲之", "颜真卿", "欧阳询", "赵孟頫"],
      image: "/images/culture/calligraphy.jpeg",
      statut: "活跃",
    },
    {
      nom_chinois: "京剧",
      pinyin: "Jīng Jù",
      categorie: "戏曲",
      description: "京剧是中国国粹，融合唱念做打，以写意的表演方式展现故事。",
      histoire: "形成于清朝晚期，融合了多种地方戏曲艺术。",
      techniques: ["唱腔", "身段", "脸谱", "服装"],
      maitres_celebres: ["梅兰芳", "程砚秋", "尚小云", "荀慧生"],
      image: "/images/culture/peking-opera.jpeg",
      statut: "复兴中",
    },
  ]);

  const festivals = ref<Festival[]>([
    {
      nom_chinois: "春节",
      pinyin: "Chūn Jié",
      date: "农历正月初一",
      description: "春节是中国最重要的传统节日，象征着新的一年的开始。",
      origine: "起源于上古时期，经历了数千年的演变。",
      activites: ["贴春联", "放鞭炮", "吃团圆饭", "发红包"],
      symboles: ["红色", "福字", "灯笼", "年兽"],
      image: "/images/culture/spring-festival.jpeg",
      region: "全国",
    },
    {
      nom_chinois: "端午节",
      pinyin: "Duān Wǔ Jié",
      date: "农历五月初五",
      description: "端午节是纪念屈原的传统节日，以吃粽子、赛龙舟为主要特色。",
      origine: "起源于战国时期，与屈原投江的传说有关。",
      activites: ["吃粽子", "赛龙舟", "挂艾草", "戴香囊"],
      symboles: ["龙舟", "粽子", "艾草", "五彩线"],
      image: "/images/culture/dragon-boat-festival.jpeg",
      region: "全国",
    },
  ]);

  const artisanat = ref<Artisanat[]>([
    {
      nom_chinois: "景德镇陶瓷",
      pinyin: "Jǐng Dé Zhèn Táo Cí",
      categorie: "陶瓷",
      description: "景德镇陶瓷以其精美的青花瓷著称，是中国传统工艺的代表。",
      region_origine: "江西省景德镇",
      materiaux: ["高岭土", "青花料", "釉料"],
      techniques: ["制胎", "施釉", "彩绘", "烧制"],
      image: "/images/culture/jingdezhen-pottery.jpeg",
      statut_patrimoine: "世界非物质文化遗产",
    },
    {
      nom_chinois: "苏州刺绣",
      pinyin: "Sū Zhōu Cì Xiù",
      categorie: "刺绣",
      description: "苏绣以其精细的针法和优美的图案闻名，是中国四大名绣之一。",
      region_origine: "江苏省苏州",
      materiaux: ["丝线", "绣布", "绣针"],
      techniques: ["平针", "双面绣", "随针", "掺针"],
      image: "/images/culture/suzhou-embroidery.jpg",
      statut_patrimoine: "国家级非物质文化遗产",
    },
  ]);

  // Getters
  const getActiveArts = () => {
    return traditionalArts.value.filter((art) => art.statut === "活跃");
  };

  const getWorldHeritageArtisanat = () => {
    return artisanat.value.filter((item) => item.statut_patrimoine === "世界非物质文化遗产");
  };

  // Actions
  const addTraditionalArt = (art: TraditionalArt) => {
    traditionalArts.value.push(art);
  };

  const addFestival = (festival: Festival) => {
    festivals.value.push(festival);
  };

  const addArtisanat = (item: Artisanat) => {
    artisanat.value.push(item);
  };

  return {
    traditionalArts,
    festivals,
    artisanat,
    getActiveArts,
    getWorldHeritageArtisanat,
    addTraditionalArt,
    addFestival,
    addArtisanat,
  };
});
