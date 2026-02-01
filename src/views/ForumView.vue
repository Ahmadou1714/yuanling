<script setup lang="ts">
import {
  FilterOutlined,
  HeartFilled,
  HeartOutlined,
  MessageOutlined,
  StarOutlined,
} from '@ant-design/icons-vue';
import { computed, ref } from 'vue';
import ChinesePlaceholder from '../components/common/ChinesePlaceholder.vue';
import CreatePostModal from '../components/forum/CreatePostModal.vue';
import { useGameStore } from '../stores/gameStore';

const gameStore = useGameStore();

interface ForumPost {
  id: number;
  region: string;
  title: string;
  content: string;
  author: string;
  date: string;
  likes: number;
  comments: number;
  type: 'food' | 'culture' | 'challenge';
  isHot?: boolean;
  isPinned?: boolean;
  isLiked?: boolean;
}

const selectedRegion = ref<string>('all');
const showCreateModal = ref(false);
const showFilters = ref(false);

const regions = ref([
  { id: 'all', name: '全部地区' },
  { id: 'north', name: '华北地区' },
  { id: 'south', name: '华南地区' },
  { id: 'east', name: '华东地区' },
  { id: 'west', name: '西部地区' },
  { id: 'central', name: '中部地区' },
]);

const posts = ref<ForumPost[]>([
  {
    id: 1,
    region: 'north',
    title: '北京烤鸭的正宗做法',
    content: '分享一下我家传的烤鸭秘方...',
    author: '京城美食家',
    date: '2024-03-15',
    likes: 128,
    comments: 45,
    type: 'food',
    isHot: true,
  },
  {
    id: 2,
    region: 'south',
    title: '广东早茶文化',
    content: '来聊聊早茶礼仪和点心种类...',
    author: '茶艺师小李',
    date: '2024-03-14',
    likes: 89,
    comments: 32,
    type: 'culture',
    isPinned: true,
  },
]);

const filteredPosts = computed(() => {
  if (selectedRegion.value === 'all') return posts.value;
  return posts.value.filter((post) => post.region === selectedRegion.value);
});

function createNewPost() {
  showCreateModal.value = true;
}

function handlePostSubmit(post: {
  title: string;
  content: string;
  region: string;
  type: 'food' | 'culture' | 'challenge';
}) {
  const newPost: ForumPost = {
    id: posts.value.length + 1,
    ...post,
    author: '当前用户', // À remplacer par l'utilisateur connecté
    date: new Date().toISOString().split('T')[0],
    likes: 0,
    comments: 0,
  };

  posts.value.unshift(newPost);
  showCreateModal.value = false;
  gameStore.shareStory(); // Récompense pour le partage
}

function toggleLike(post: ForumPost) {
  post.isLiked = !post.isLiked;
  post.likes += post.isLiked ? 1 : -1;
  if (post.isLiked) {
    gameStore.addPoints(5, 'forum');
  }
}

function toggleBookmark(post: ForumPost) {
  // À implémenter avec le système de favoris
  void post;
  gameStore.addPoints(3, 'forum');
}
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <header class="text-center mb-8">
      <h1
        class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2"
      >
        文化交流论坛
      </h1>
      <p class="text-sm md:text-base text-gray-600 dark:text-gray-300">
        分享地方特色，共话文化传承
      </p>
    </header>

    <!-- Bouton de création mobile -->
    <div class="fixed bottom-4 right-4 z-40 md:hidden">
      <button
        class="btn-primary rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:shadow-xl"
        @click="createNewPost"
      >
        <span class="text-2xl">+</span>
      </button>
    </div>

    <!-- Filtres régionaux -->
    <div class="mb-6">
      <!-- Version mobile -->
      <div class="md:hidden">
        <button
          class="w-full px-4 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm flex items-center justify-between"
          @click="showFilters = !showFilters"
        >
          <span class="flex items-center gap-2">
            <FilterOutlined />
            <span>{{
              regions.find((r) => r.id === selectedRegion)?.name || '选择地区'
            }}</span>
          </span>
          <span
            class="transform transition-transform"
            :class="{ 'rotate-180': showFilters }"
            >▼</span
          >
        </button>

        <div
          v-if="showFilters"
          class="absolute z-50 mt-2 w-[calc(100%-2rem)] bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700"
        >
          <button
            v-for="region in regions"
            :key="region.id"
            class="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg"
            :class="{
              'bg-primary-50 dark:bg-primary-900/20':
                selectedRegion === region.id,
            }"
            @click="
              () => {
                selectedRegion = region.id;
                showFilters = false;
              }
            "
          >
            {{ region.name }}
          </button>
        </div>
      </div>

      <!-- Version desktop -->
      <div class="hidden md:flex items-center justify-between">
        <div class="flex gap-4">
          <button
            v-for="region in regions"
            :key="region.id"
            class="px-4 py-2 rounded-full transition-colors"
            :class="[
              selectedRegion === region.id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300',
            ]"
            @click="selectedRegion = region.id"
          >
            {{ region.name }}
          </button>
        </div>
        <button
          class="btn-primary flex items-center gap-2"
          @click="createNewPost"
        >
          <span class="text-lg">+</span>
          发布新话题
        </button>
      </div>
    </div>

    <!-- Liste des posts -->
    <div class="grid gap-4">
      <article
        v-for="post in filteredPosts"
        :key="post.id"
        class="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-6 shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-1"
        @click="$router.push({ name: 'post-detail', params: { id: post.id } })"
      >
        <div class="flex gap-3 md:gap-4">
          <div
            class="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 overflow-hidden rounded-lg"
          >
            <ChinesePlaceholder
              :type="post.type"
              size="sm"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="flex-1 min-w-0">
            <div
              class="flex flex-col md:flex-row md:items-start justify-between mb-2"
            >
              <div>
                <h3
                  class="text-base md:text-xl font-bold text-gray-900 dark:text-white hover:text-primary-600 truncate"
                >
                  {{ post.title }}
                </h3>
                <p class="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                  {{ post.author }} · {{ post.date }}
                </p>
              </div>
              <div class="flex gap-1 mt-1 md:mt-0">
                <span
                  v-if="post.isHot"
                  class="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded-full"
                  >热门</span
                >
                <span
                  v-if="post.isPinned"
                  class="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded-full"
                  >置顶</span
                >
              </div>
            </div>
            <p
              class="text-sm md:text-base text-gray-600 dark:text-gray-300 mb-3 line-clamp-2"
            >
              {{ post.content }}
            </p>
            <div
              class="flex items-center gap-4 md:gap-6 text-xs md:text-sm text-gray-500"
            >
              <button
                class="flex items-center gap-1 hover:text-primary-600"
                @click.stop="toggleLike(post)"
              >
                <component
                  :is="post.isLiked ? HeartFilled : HeartOutlined"
                  class="w-3 h-3 md:w-4 md:h-4"
                />
                {{ post.likes }}
              </button>
              <button class="flex items-center gap-1 hover:text-primary-600">
                <component
                  :is="MessageOutlined"
                  class="w-3 h-3 md:w-4 md:h-4"
                />
                {{ post.comments }}
              </button>
              <button
                class="flex items-center gap-1 hover:text-primary-600"
                @click.stop="toggleBookmark(post)"
              >
                <component :is="StarOutlined" class="w-3 h-3 md:w-4 md:h-4" />
                收藏
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>

    <!-- Modal de création de post -->
    <CreatePostModal
      :is-open="showCreateModal"
      @close="showCreateModal = false"
      @submit="handlePostSubmit"
    />
  </div>
</template>

<style>
.btn-primary {
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.btn-primary:active {
  transform: scale(0.95);
}

@media (max-width: 768px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
</style>
