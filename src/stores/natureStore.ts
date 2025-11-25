import { defineStore } from "pinia";
import { ref } from "vue";
import type { EcologicalPractice, MedicinalPlant, TraditionalGarden } from "../types/nature";

export const useNatureStore = defineStore("nature", () => {
  // État
  const medicinalPlants = ref<MedicinalPlant[]>([
    {
      nom_chinois: "人参",
      pinyin: "Rén Shēn",
      description: "人参是一种珍贵的草本植物，在中国传统医学中具有重要地位。",
      proprietes_medicinales: "补气养血，安神益智",
      region_origine: "中国东北",
      image: "/images/nature/ginseng.jpeg",
      saison_recolte: "秋季",
      niveau_rarete: "珍稀",
    },
    {
      nom_chinois: "灵芝",
      pinyin: "Líng Zhī",
      description: "灵芝被誉为“仙草”，在中国传统医学中具有极高的药用价值。",
      proprietes_medicinales: "增强免疫力，延年益寿",
      region_origine: "中国南方",
      image: "/images/nature/lingzhi.jpeg",
      saison_recolte: "全年",
      niveau_rarete: "非常稀有",
    },
    // {
    //   nom_chinois: "当归",
    //   pinyin: "Dāng Guī",
    //   description: "当归是中医妇科常用药材，被誉为“血中之圣药”。",
    //   proprietes_medicinales: "补血活血，调经止痛",
    //   region_origine: "甘肃",
    //   image: "/images/nature/danggui.jpeg",
    //   saison_recolte: "秋季",
    //   niveau_rarete: "常见",
    // },
  ]);

  const traditionalGardens = ref<TraditionalGarden[]>([
    {
      nom_chinois: "拙政园",
      pinyin: "Zhuō Zhèng Yuán",
      localisation: "江苏省苏州市",
      periode_historique: "明朝",
      style_architectural: "江南园林",
      description: "拙政园是中国四大名园之一，以其精致的园林艺术闻名于世。",
      points_interet: ["远香堂", "倒影楼", "听雨轩"],
      image: "/images/nature/humble-administrator-garden.jpeg",
      statut_patrimoine: "世界文化遗产",
    },
    {
      nom_chinois: "留园",
      pinyin: "Liú Yuán",
      localisation: "江苏省苏州市",
      periode_historique: "清朝",
      style_architectural: "江南园林",
      description: "留园以其独特的假山设计和精美的建筑布局著称。",
      points_interet: ["冠云峰", "涵碧山房", "五峰仙馆"],
      image: "/images/nature/liuyuan.jpeg",
      statut_patrimoine: "世界文化遗产",
    },
    {
      nom_chinois: "网师园",
      pinyin: "Wǎng Shī Yuán",
      localisation: "江苏省苏州市",
      periode_historique: "宋朝",
      style_architectural: "江南园林",
      description: "网师园是苏州园林中最小的一个，但布局精巧，意境深远。",
      points_interet: ["月到风来亭", "殿春簃", "看松读画轩"],
      image: "/images/nature/wangshiyuan.jpeg",
      statut_patrimoine: "世界文化遗产",
    },
  ]);

  const ecologicalPractices = ref<EcologicalPractice[]>([
    {
      nom_chinois: "梯田农业",
      pinyin: "Tī Tián Nóng Yè",
      description: "梯田是中国古代农业智慧的结晶，体现了人与自然和谐共生的理念。",
      impact_environnemental: "防止水土流失，保持生态平衡",
      region_origine: "中国南方山区",
      etat_actuel: "仍在广泛使用",
      preservation: "列入非物质文化遗产名录",
      image: "/images/nature/rice-terraces.jpeg",
    },
    {
      nom_chinois: "桑基鱼塘",
      pinyin: "Sāng Jī Yú Táng",
      description: "桑基鱼塘是一种传统的生态农业系统，实现了资源的循环利用。",
      impact_environnemental: "维持生态平衡，提高资源利用效率",
      region_origine: "珠江三角洲",
      etat_actuel: "部分使用",
      preservation: "传统农业文化遗产",
      image: "/images/nature/sangjiyutang.jpeg",
    },
    {
      nom_chinois: "稻鱼共生",
      pinyin: "Dào Yú Gòng Shēng",
      description: "稻鱼共生系统是一种可持续的农业模式，实现了水稻种植和鱼类养殖的有机结合。",
      impact_environnemental: "减少农药使用，提高土壤肥力",
      region_origine: "中国南方",
      etat_actuel: "仍在广泛使用",
      preservation: "农业文化遗产",
      image: "/images/nature/daoyugongsheng.jpeg",
    },
  ]);

  // Getters
  const getRarePlants = () => {
    return medicinalPlants.value.filter(
      (plant) => plant.niveau_rarete === "珍稀" || plant.niveau_rarete === "非常稀有"
    );
  };

  const getUnescoGardens = () => {
    return traditionalGardens.value.filter((garden) => garden.statut_patrimoine === "世界文化遗产");
  };

  // Actions
  const addMedicinalPlant = (plant: MedicinalPlant) => {
    medicinalPlants.value.push(plant);
  };

  const addTraditionalGarden = (garden: TraditionalGarden) => {
    traditionalGardens.value.push(garden);
  };

  const addEcologicalPractice = (practice: EcologicalPractice) => {
    ecologicalPractices.value.push(practice);
  };

  return {
    medicinalPlants,
    traditionalGardens,
    ecologicalPractices,
    getRarePlants,
    getUnescoGardens,
    addMedicinalPlant,
    addTraditionalGarden,
    addEcologicalPractice,
  };
});
