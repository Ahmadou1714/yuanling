<script setup lang="ts">
import { CommentOutlined, FireOutlined, MessageOutlined, StarOutlined, TeamOutlined } from "@ant-design/icons-vue";
import { ref } from "vue";
import ChinesePlaceholder from "../components/common/ChinesePlaceholder.vue";
import { useGameStore } from "../stores/gameStore";

const gameStore = useGameStore();

const dailyChallenge = ref({
  title: "今日挑战",
  description: "你认为哪个地区的小吃最能代表中国美食文化？为什么？",
  type: "food" as const,
  options: ["川渝火锅", "粤式点心", "苏杭小吃", "东北饺子"],
  reward: {
    points: 100,
    title: "美食评论家",
  },
});

const featuredChallenges = ref([
  {
    id: 1,
    title: "川菜文化大使",
    description: "分享一道你最爱的川菜，讲述其背后的故事",
    image: "/images/sichuan.jpg",
    difficulty: "中等",
    participants: 1234,
    reward: "川菜文化大使称号",
  },
  {
    id: 2,
    title: "江南韵味",
    description: "探索江南茶文化的精髓",
    image: "/images/jiangnan.jpg",
    difficulty: "简单",
    participants: 856,
    reward: "茶艺传承者勋章",
  },
  {
    id: 3,
    title: "粤式点心艺术",
    description: "展示广东茶点制作技艺",
    image: "/images/guangdong.jpg",
    difficulty: "困难",
    participants: 567,
    reward: "点心艺术家徽章",
  },
]);

const formatParticipants = (number: number) => {
  if (number >= 10000) {
    return `${(number / 10000).toFixed(1)}万人`;
  }
  return `${number}人`;
};

const hotTopics = ref([
  {
    id: 1,
    title: "最受欢迎的传统小吃评选",
    description: "为你家乡的特色小吃发声",
    participants: 23000,
    type: "food" as const,
    hot: true,
    comments: 1250,
  },
  {
    id: 2,
    title: "地方特色文化争霸赛",
    description: "展示你的家乡独特文化魅力",
    participants: 18000,
    type: "culture" as const,
    hot: true,
    comments: 856,
  },
  {
    id: 3,
    title: "寻找城市文化传承人",
    description: "发掘身边的文化守护者",
    participants: 15000,
    type: "challenge" as const,
    new: true,
    comments: 642,
  },
]);

const teamChallenges = ref([
  {
    id: 1,
    title: "省际文化交流赛",
    reward: "最佳文化交流团队称号",
    description: "组织跨省文化交流活动，促进地区文化互动",
    members: "5-10人",
    endTime: "3天后结束",
  },
  {
    id: 2,
    title: "传统艺术展演赛",
    reward: "传统艺术团队金奖",
    description: "展示你们地区的特色传统艺术",
    members: "3-8人",
    endTime: "5天后结束",
  },
]);
</script>

<template>
  <div class="space-y-12">
    <!-- Hero Section -->
    <section class="relative h-[500px] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-700/90"></div>
      <div class="relative z-10 text-center space-y-6 px-4">
        <h1 class="text-4xl md:text-6xl font-bold text-white">探索中华文化之美</h1>
        <p class="text-xl text-white/90 max-w-2xl mx-auto">通过有趣的互动挑战，了解中国各地的独特文化和美食传统</p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            class="bg-white text-primary-600 px-8 py-3 rounded-full font-medium hover:bg-primary-50 transition-colors"
          >
            开始探索
          </button>
          <button
            class="bg-primary-500 text-white px-8 py-3 rounded-full font-medium hover:bg-primary-600 transition-colors"
          >
            组队挑战
          </button>
        </div>
      </div>
    </section>

    <!-- Quick Stats -->
    <section class="container mx-auto px-4">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
          <div class="text-2xl font-bold text-primary-600 float-animation">{{ gameStore.level }}</div>
          <div class="text-sm text-gray-600 dark:text-gray-400">当前等级</div>
        </div>
        <div class="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
          <div class="text-2xl font-bold text-primary-600 float-animation">{{ gameStore.culturalTokens }}</div>
          <div class="text-sm text-gray-600 dark:text-gray-400">文化代币</div>
        </div>
        <div class="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
          <div class="text-2xl font-bold text-primary-600 float-animation">{{ gameStore.streakDays }}</div>
          <div class="text-sm text-gray-600 dark:text-gray-400">连续打卡</div>
        </div>
        <div class="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
          <div class="text-2xl font-bold text-green-600 float-animation">{{ gameStore.points }}</div>
          <div class="text-sm text-gray-600 dark:text-gray-400">积分</div>
        </div>
      </div>
    </section>

    <!-- Daily Challenge -->
    <section class="container mx-auto px-4">
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
        <div class="md:flex">
          <div class="md:w-1/2 relative">
            <ChinesePlaceholder :type="dailyChallenge.type" size="lg" class="h-64 w-full md:h-full" />
            <div class="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
              <span class="text-white text-sm">每日挑战</span>
            </div>
          </div>
          <div class="p-8 md:w-1/2">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-2xl font-bold text-gray-900 dark:text-white">{{ dailyChallenge.title }}</h2>
              <div class="flex items-center space-x-2">
                <span class="text-sm text-gray-600">奖励:</span>
                <span class="text-red-600 font-bold">{{ dailyChallenge.reward.points }}积分</span>
                <span class="text-red-600 font-bold">+{{ dailyChallenge.reward.title }}</span>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 mb-6">{{ dailyChallenge.description }}</p>
            <div class="grid grid-cols-2 gap-4">
              <button
                v-for="option in dailyChallenge.options"
                :key="option"
                class="px-4 py-2 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-600 hover:text-white transition-colors"
              >
                {{ option }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Hot Topics -->
    <section class="container mx-auto px-4">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white shine-effect">热门话题</h2>
        <button class="text-primary-600 hover:text-primary-700 text-sm font-medium group flex items-center gap-2">
          查看全部
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="topic in hotTopics"
          :key="topic.id"
          class="card-hover bg-white dark:bg-gray-800 rounded-xl overflow-hidden group"
        >
          <div class="relative h-32">
            <ChinesePlaceholder
              :type="topic.type"
              size="md"
              class="w-full h-full transition-transform group-hover:scale-110"
            />
            <div class="absolute top-2 right-2 flex gap-2">
              <span
                v-if="topic.hot"
                class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full flex items-center gap-1 badge-glow"
              >
                <component :is="FireOutlined" class="w-3 h-3" />
                火爆
              </span>
              <span
                v-if="topic.new"
                class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full flex items-center gap-1 badge-glow"
              >
                <component :is="StarOutlined" class="w-3 h-3" />
                新
              </span>
            </div>
          </div>

          <div class="p-6">
            <h3
              class="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 transition-colors"
            >
              {{ topic.title }}
            </h3>
            <p class="text-gray-600 dark:text-gray-400 text-sm mb-4">
              {{ topic.description }}
            </p>
            <div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
              <span class="flex items-center gap-1 group-hover:text-primary-600 transition-colors">
                <component :is="TeamOutlined" class="w-4 h-4" />
                {{ formatParticipants(topic.participants) }}参与
              </span>
              <span class="flex items-center gap-1 group-hover:text-primary-600 transition-colors">
                <component :is="CommentOutlined" class="w-4 h-4" />
                {{ topic.comments }} 评论
              </span>
            </div>
            <button class="mt-4 w-full btn-secondary flex items-center justify-center gap-2 group">
              <component :is="MessageOutlined" class="w-4 h-4 group-hover:rotate-12 transition-transform" />
              参与讨论
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Challenges -->
    <section class="container mx-auto px-4">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">团队挑战</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="challenge in teamChallenges"
          :key="challenge.id"
          class="bg-white dark:bg-gray-800 rounded-xl p-6 border-2 border-primary-100 hover:border-primary-300 transition-colors"
        >
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {{ challenge.title }}
          </h3>
          <div class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p class="flex items-center">
              <span class="text-red-600 font-semibold mr-2">奖励:</span>
              {{ challenge.reward }}
            </p>
            <p class="flex items-center">
              <span class="text-gray-900 dark:text-white font-semibold mr-2">人数:</span>
              {{ challenge.members }}
            </p>
            <p class="flex items-center">
              <span class="text-gray-900 dark:text-white font-semibold mr-2">时间:</span>
              {{ challenge.endTime }}
            </p>
          </div>
          <button class="mt-4 w-full btn-primary">立即组队</button>
        </div>
      </div>
    </section>

    <!-- Featured Challenges -->
    <section class="container mx-auto px-4">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">精选挑战</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="challenge in featuredChallenges"
          :key="challenge.id"
          class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
        >
          <div class="relative">
            <img :src="challenge.image" :alt="challenge.title" class="h-48 w-full object-cover" />
            <div
              class="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm"
            >
              {{ challenge.participants }}人参与
            </div>
          </div>
          <div class="p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
                {{ challenge.title }}
              </h3>
              <span
                class="px-3 py-1 text-sm rounded-full"
                :class="{
                  'bg-green-100 text-green-800': challenge.difficulty === '简单',
                  'bg-yellow-100 text-yellow-800': challenge.difficulty === '中等',
                  'bg-red-100 text-red-800': challenge.difficulty === '困难',
                }"
              >
                {{ challenge.difficulty }}
              </span>
            </div>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              {{ challenge.description }}
            </p>
            <div class="flex items-center justify-between mb-4">
              <span class="text-sm text-red-600 font-semibold">奖励: {{ challenge.reward }}</span>
            </div>
            <button class="w-full btn-primary">开始挑战</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
