<script setup lang="ts">
import {
  CommentOutlined,
  HeartFilled,
  HeartOutlined,
  ShareAltOutlined,
  WechatOutlined,
  WeiboOutlined,
} from '@ant-design/icons-vue';
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import ChineseAvatar from '../components/common/ChineseAvatar.vue';
import ChinesePlaceholder from '../components/common/ChinesePlaceholder.vue';
import { useGameStore } from '../stores/gameStore';

const route = useRoute();
const gameStore = useGameStore();

interface Comment {
  id: number;
  content: string;
  author: string;
  date: string;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
  parentId?: number;
  mentionedUser?: string;
}

interface UserBadge {
  type: 'mentor' | 'expert' | 'newbie';
  label: string;
  color: string;
}

interface PostImage {
  url: string;
  caption: string;
}

interface CulturalTreasure {
  id: number;
  name: string;
  description: string;
  region: string;
  rarity: 'common' | 'rare' | 'legendary';
  imageUrl: string;
  isCollected: boolean;
  category: 'artifact' | 'tradition' | 'landmark' | 'recipe';
}

interface MiniGame {
  id: number;
  type: 'memory' | 'puzzle' | 'calligraphy' | 'riddle';
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  reward: {
    points: number;
    treasure?: CulturalTreasure;
  };
  isCompleted: boolean;
}

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  type: 'food' | 'culture' | 'challenge';
  region: string;
  reactions: Record<string, number>;
  views: number;
  tags: string[];
  images: PostImage[];
  userBadges: UserBadge[];
  expertTips?: string[];
  isExpert: boolean;
  treasures: CulturalTreasure[];
  relatedGames: MiniGame[];
}

// Données temporaires pour la démo
const post = ref<Post>({
  id: Number(route.params.id),
  title: '探索传统美食的奥秘',
  content: '今天我们来聊聊...',
  author: '美食达人',
  date: '2024-03-20',
  likes: 156,
  comments: 89,
  isLiked: false,
  type: 'food',
  region: '四川',
  reactions: {
    '👍': 156,
    '🌶️': 89,
    '😋': 67,
    '💝': 45,
  },
  views: 1289,
  tags: ['川菜', '火锅', '美食技巧', '传统文化'],
  images: [
    {
      url: '/images/hotpot1.jpg',
      caption: '传统四川火锅底料制作过程',
    },
    {
      url: '/images/hotpot2.jpg',
      caption: '火锅锅底熬制中',
    },
    {
      url: '/images/spices.jpg',
      caption: '精选花椒和干辣椒',
    },
    {
      url: '/images/final-dish.jpg',
      caption: '成品展示：香气四溢的火锅',
    },
  ],
  userBadges: [
    {
      type: 'expert',
      label: '美食专家',
      color: 'text-yellow-500',
    },
  ],
  expertTips: [
    '选择花椒时要注意颜色和香气',
    '炒制时火候的控制很关键',
    '可以根据个人口味调整辣度',
  ],
  isExpert: true,
  treasures: [],
  relatedGames: [],
});

const comments = ref<Comment[]>([
  {
    id: 1,
    content: '感谢分享！我一直在寻找正宗的配方',
    author: '美食爱好者',
    date: '2024-03-15',
    likes: 23,
    isLiked: false,
    replies: [
      {
        id: 2,
        content: '确实是非常详细的配方说明',
        author: '老饕',
        date: '2024-03-15',
        likes: 8,
        isLiked: false,
      },
    ],
  },
]);

const commentInput = ref<HTMLTextAreaElement | null>(null);

// Articles similaires
const similarPosts = ref<
  Array<{
    id: number;
    title: string;
    author: string;
    likes: number;
    comments: number;
    type: 'food' | 'culture' | 'challenge';
  }>
>([
  {
    id: 101,
    title: '重庆火锅和四川火锅的区别',
    author: '火锅研究员',
    likes: 189,
    comments: 45,
    type: 'food',
  },
  {
    id: 102,
    title: '火锅底料的进化史',
    author: '美食历史家',
    likes: 167,
    comments: 34,
    type: 'culture',
  },
]);

const showShareModal = ref(false);
const replyTo = ref<{ id: number; author: string } | null>(null);
const newComment = ref('');
const showEmojiPicker = ref(false);

const availableReactions = ['👍', '🌶️', '😋', '💝', '👏', '🎉'];

const reactionHistory = ref<string[]>([]);
const showReactionAnimation = ref(false);
const lastReaction = ref('');
const shareUrl = computed(
  () => `https://yuanling.com/forum/post/${post.value.id}`,
);

const showImageModal = ref(false);
const selectedImage = ref<PostImage | null>(null);
const showExpertTips = ref(false);

// Gestion des trésors culturels
function collectTreasure(treasure: CulturalTreasure) {
  if (!treasure.isCollected) {
    treasure.isCollected = true;
    gameStore.addPoints(10, 'forum');
    // Ajouter une animation ou notification de succès
  }
}

// Gestion des mini-jeux
function startGame(game: MiniGame) {
  if (!game.isCompleted) {
    // Simuler le lancement du jeu
    const gameTypes = {
      memory: '记忆配对游戏',
      puzzle: '拼图游戏',
      calligraphy: '书法练习',
      riddle: '文化谜题',
    };

    alert(`即将开始${gameTypes[game.type]}: ${game.title}`);
    // Dans une vraie implémentation, on lancerait le composant du jeu
  }
}

// Données de démonstration pour les trésors et les jeux
post.value.treasures = [
  {
    id: 1,
    name: '传统火锅底料',
    description: '源自四川的秘传配方',
    region: '四川',
    rarity: 'rare',
    imageUrl: '/images/hotpot-base.jpg',
    isCollected: false,
    category: 'recipe',
  },
  {
    id: 2,
    name: '青花瓷器',
    description: '景德镇特色工艺',
    region: '江西',
    rarity: 'legendary',
    imageUrl: '/images/porcelain.jpg',
    isCollected: false,
    category: 'artifact',
  },
];

post.value.relatedGames = [
  {
    id: 1,
    type: 'memory',
    title: '中国调味品配对',
    description: '考验你对各种中国调味品的记忆力',
    difficulty: 'medium',
    reward: {
      points: 50,
      treasure: post.value.treasures[0],
    },
    isCompleted: false,
  },
  {
    id: 2,
    type: 'puzzle',
    title: '传统器皿拼图',
    description: '还原古代烹饪器具的形状',
    difficulty: 'easy',
    reward: {
      points: 30,
    },
    isCompleted: false,
  },
];

function openImageModal(image: PostImage) {
  selectedImage.value = image;
  showImageModal.value = true;
}

function requestMentoring() {
  // Simuler une demande de mentorat
  gameStore.addPoints(20, 'forum');
  // Logique à implémenter pour la mise en relation
}

function addReaction(emoji: string) {
  if (!post.value.reactions[emoji]) {
    post.value.reactions[emoji] = 0;
  }

  if (!reactionHistory.value.includes(emoji)) {
    post.value.reactions[emoji]++;
    reactionHistory.value.push(emoji);
    lastReaction.value = emoji;
    showReactionAnimation.value = true;
    gameStore.addPoints(2, 'forum');

    if (reactionHistory.value.length > 5) {
      reactionHistory.value.shift();
    }

    setTimeout(() => {
      showReactionAnimation.value = false;
    }, 1000);
  }
}

function toggleLike() {
  post.value.isLiked = !post.value.isLiked;
  post.value.likes += post.value.isLiked ? 1 : -1;
  if (post.value.isLiked) {
    gameStore.addPoints(5, 'forum');
  }
}

function submitComment() {
  if (!newComment.value.trim()) return;

  const comment: Comment = {
    id: Date.now(),
    content: newComment.value,
    author: '当前用户',
    date: new Date().toISOString().split('T')[0],
    likes: 0,
    isLiked: false,
  };

  if (replyTo.value) {
    comment.parentId = replyTo.value.id;
    comment.mentionedUser = replyTo.value.author;

    // Trouver le commentaire parent et ajouter la réponse
    const findAndAddReply = (comments: Comment[]) => {
      for (const c of comments) {
        if (c.id === replyTo.value?.id) {
          if (!c.replies) c.replies = [];
          c.replies.push(comment);
          return true;
        }
        if (c.replies && findAndAddReply(c.replies)) {
          return true;
        }
      }
      return false;
    };

    if (!findAndAddReply(comments.value)) {
      comments.value.unshift(comment);
    }
  } else {
    comments.value.unshift(comment);
  }

  newComment.value = '';
  replyTo.value = null;
  gameStore.addPoints(10, 'forum');
}

function sharePost(platform: 'wechat' | 'weibo') {
  // Simulation du partage
  console.log(`Partage sur ${platform}`);
  showShareModal.value = false;
  gameStore.addPoints(15, 'forum');
}

async function copyShareLink() {
  try {
    await navigator.clipboard.writeText(shareUrl.value);
    // Ajouter une notification de succès ici si nécessaire
    gameStore.addPoints(5, 'forum');
  } catch (err) {
    console.error('Erreur lors de la copie:', err);
  }
}

const formattedDate = computed(() => {
  const date = new Date(post.value.date);
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
});
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <!-- Article principal -->
    <article
      class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
    >
      <!-- En-tête -->
      <header class="p-6 border-b border-gray-200 dark:border-gray-700">
        <h1
          class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4"
        >
          {{ post.title }}
        </h1>
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <ChineseAvatar :seed="post.author" size="md" />
            <div>
              <p class="font-medium text-gray-900 dark:text-white">
                {{ post.author }}
              </p>
              <p class="text-sm text-gray-500">{{ formattedDate }}</p>
            </div>
          </div>
          <div class="flex items-center space-x-2 text-sm text-gray-500">
            <span>{{ post.views }} 阅读</span>
            <span>·</span>
            <span>{{ comments.length }} 评论</span>
          </div>
        </div>
      </header>

      <!-- Contenu -->
      <div class="p-6">
        <div
          class="prose dark:prose-invert max-w-none mb-6 whitespace-pre-wrap"
        >
          {{ post.content }}
        </div>

        <!-- Tags -->
        <div class="flex flex-wrap gap-2 mb-6">
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-sm"
          >
            #{{ tag }}
          </span>
        </div>

        <!-- Galerie d'images -->
        <div v-if="post.images.length" class="mt-6 grid grid-cols-2 gap-4">
          <div
            v-for="image in post.images"
            :key="image.url"
            class="relative group cursor-pointer rounded-lg overflow-hidden"
            @click="openImageModal(image)"
          >
            <img
              :src="image.url"
              :alt="image.caption"
              class="w-full h-48 object-cover"
            />
            <div
              class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
            >
              <p class="text-white text-sm text-center px-4">
                {{ image.caption }}
              </p>
            </div>
          </div>
        </div>

        <!-- Badges et expertise -->
        <div class="mt-6 flex flex-wrap items-center gap-3">
          <div
            v-for="badge in post.userBadges"
            :key="badge.type"
            class="px-3 py-1 rounded-full text-sm font-medium"
            :class="badge.color"
          >
            {{ badge.label }}
          </div>

          <button
            v-if="post.isExpert"
            class="ml-auto px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
            @click="requestMentoring"
          >
            <span>请教达人</span>
            <span class="text-xs">(+20积分)</span>
          </button>
        </div>

        <!-- Conseils d'expert -->
        <div v-if="post.expertTips?.length" class="mt-6">
          <button
            class="flex items-center gap-2 text-primary-600 hover:text-primary-700"
            @click="showExpertTips = !showExpertTips"
          >
            <span class="text-lg">{{ showExpertTips ? '↓' : '→' }}</span>
            <span>达人小贴士</span>
          </button>

          <div v-if="showExpertTips" class="mt-4 space-y-3">
            <div
              v-for="(tip, index) in post.expertTips"
              :key="index"
              class="flex items-start gap-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg"
            >
              <span class="text-primary-600 text-lg">💡</span>
              <p class="text-gray-700 dark:text-gray-300">{{ tip }}</p>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div
          class="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700"
        >
          <button
            class="flex items-center gap-2 px-4 py-2 rounded-full transition-colors"
            :class="[
              post.isLiked
                ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700',
            ]"
            @click="toggleLike"
          >
            <component :is="post.isLiked ? HeartFilled : HeartOutlined" />
            <span>{{ post.likes }}</span>
          </button>

          <button
            class="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
            @click="commentInput?.focus()"
          >
            <CommentOutlined />
            <span>{{ comments.length }}</span>
          </button>

          <button
            class="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
            @click="showShareModal = true"
          >
            <ShareAltOutlined />
            <span>分享</span>
          </button>

          <div class="relative">
            <button
              class="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              @click="showEmojiPicker = !showEmojiPicker"
            >
              😊 表情
            </button>
            <!-- Sélecteur d'emoji -->
            <div
              v-if="showEmojiPicker"
              class="absolute bottom-full left-0 mb-2 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 flex gap-2"
            >
              <button
                v-for="emoji in availableReactions"
                :key="emoji"
                class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                @click="addReaction(emoji)"
              >
                {{ emoji }}
              </button>
            </div>
          </div>
        </div>

        <!-- Réactions -->
        <div class="flex flex-wrap gap-2 mt-4 relative">
          <div
            v-if="showReactionAnimation"
            class="absolute -top-8 left-1/2 transform -translate-x-1/2 text-2xl reaction-float-animation"
          >
            {{ lastReaction }}
          </div>

          <div
            v-for="(count, emoji) in post.reactions"
            :key="emoji"
            class="flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            :class="{
              'ring-2 ring-primary-500': reactionHistory.includes(emoji),
            }"
            @click="addReaction(emoji)"
          >
            <span class="transform hover:scale-125 transition-transform">{{
              emoji
            }}</span>
            <span class="text-sm text-gray-600 dark:text-gray-300">{{
              count
            }}</span>
          </div>
        </div>
      </div>
    </article>

    <!-- Trésors culturels -->
    <div class="mt-8">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
        相关文化珍宝
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          v-for="treasure in post.treasures"
          :key="treasure.id"
          class="bg-white dark:bg-gray-800 rounded-xl p-4 hover:shadow-lg transition-all transform hover:-translate-y-1 cursor-pointer"
        >
          <div class="relative">
            <img
              :src="treasure.imageUrl"
              :alt="treasure.name"
              class="w-full h-32 object-cover rounded-lg mb-3"
            />
            <span
              class="absolute top-2 right-2 px-2 py-1 text-xs rounded-full"
              :class="{
                'bg-green-100 text-green-800': treasure.rarity === 'common',
                'bg-blue-100 text-blue-800': treasure.rarity === 'rare',
                'bg-purple-100 text-purple-800':
                  treasure.rarity === 'legendary',
              }"
            >
              {{
                treasure.rarity === 'common'
                  ? '普通'
                  : treasure.rarity === 'rare'
                    ? '稀有'
                    : '传说'
              }}
            </span>
          </div>
          <h3 class="font-medium text-gray-900 dark:text-white mb-1">
            {{ treasure.name }}
          </h3>
          <p class="text-sm text-gray-500 mb-2">{{ treasure.region }}</p>
          <button
            class="w-full px-3 py-1.5 rounded-lg text-sm"
            :class="[
              treasure.isCollected
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20'
                : 'bg-primary-600 text-white hover:bg-primary-700',
            ]"
            @click="collectTreasure(treasure)"
          >
            {{ treasure.isCollected ? '已收藏' : '收藏' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Mini-jeux culturels -->
    <div class="mt-8">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
        趣味小游戏
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="game in post.relatedGames"
          :key="game.id"
          class="bg-white dark:bg-gray-800 rounded-xl p-4 hover:shadow-lg transition-all"
        >
          <div class="flex items-start gap-4">
            <div
              class="w-16 h-16 flex-shrink-0 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center"
            >
              <span class="text-2xl">
                {{
                  game.type === 'memory'
                    ? '🎴'
                    : game.type === 'puzzle'
                      ? '🧩'
                      : game.type === 'calligraphy'
                        ? '✒️'
                        : '❓'
                }}
              </span>
            </div>
            <div class="flex-1">
              <h3 class="font-medium text-gray-900 dark:text-white mb-1">
                {{ game.title }}
              </h3>
              <p class="text-sm text-gray-500 mb-2">{{ game.description }}</p>
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span
                    class="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700"
                  >
                    {{
                      game.difficulty === 'easy'
                        ? '简单'
                        : game.difficulty === 'medium'
                          ? '中等'
                          : '困难'
                    }}
                  </span>
                  <span class="text-xs text-primary-600"
                    >+{{ game.reward.points }}积分</span
                  >
                </div>
                <button
                  class="px-3 py-1.5 rounded-lg text-sm"
                  :class="[
                    game.isCompleted
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/20'
                      : 'bg-primary-600 text-white hover:bg-primary-700',
                  ]"
                  @click="startGame(game)"
                >
                  {{ game.isCompleted ? '已完成' : '开始游戏' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Articles similaires -->
    <div class="mt-8">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
        相关推荐
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article
          v-for="post in similarPosts"
          :key="post.id"
          class="bg-white dark:bg-gray-800 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer"
          @click="
            $router.push({ name: 'post-detail', params: { id: post.id } })
          "
        >
          <div class="flex gap-4">
            <div class="w-20 h-20 flex-shrink-0">
              <ChinesePlaceholder :type="post.type" size="xs" />
            </div>
            <div>
              <h3 class="font-medium text-gray-900 dark:text-white mb-2">
                {{ post.title }}
              </h3>
              <div class="flex items-center gap-4 text-sm text-gray-500">
                <span>{{ post.author }}</span>
                <span>{{ post.likes }} 赞</span>
                <span>{{ post.comments }} 评论</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- Section commentaires -->
    <div class="mt-8">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
        评论 ({{ comments.length }})
      </h2>

      <!-- Formulaire de commentaire -->
      <div class="bg-white dark:bg-gray-800 rounded-xl p-4 mb-6">
        <div class="flex items-center gap-2 mb-2">
          <ChineseAvatar seed="current_user" size="sm" />
          <span class="text-sm text-gray-600 dark:text-gray-400">
            {{ replyTo ? `回复 @${replyTo.author}` : '发表评论' }}
          </span>
        </div>
        <textarea
          v-model="newComment"
          ref="commentInput"
          rows="3"
          class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 resize-none"
          :placeholder="replyTo ? '回复评论...' : '发表评论...'"
        ></textarea>
        <div class="flex justify-between items-center mt-2">
          <button
            v-if="replyTo"
            class="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            @click="replyTo = null"
          >
            取消回复
          </button>
          <button
            class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
            :disabled="!newComment.trim()"
            @click="submitComment"
          >
            发表评论
          </button>
        </div>
      </div>

      <!-- Liste des commentaires -->
      <div class="space-y-4">
        <div
          v-for="comment in comments"
          :key="comment.id"
          class="bg-white dark:bg-gray-800 rounded-xl p-4"
        >
          <div class="flex items-start gap-4">
            <ChineseAvatar :seed="comment.author" size="sm" />
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <span class="font-medium text-gray-900 dark:text-white">{{
                  comment.author
                }}</span>
                <span class="text-sm text-gray-500">{{ comment.date }}</span>
              </div>
              <p class="mt-2 text-gray-600 dark:text-gray-300">
                <span v-if="comment.mentionedUser" class="text-primary-600"
                  >@{{ comment.mentionedUser }}
                </span>
                {{ comment.content }}
              </p>
              <div class="flex items-center gap-4 mt-2">
                <button
                  class="text-sm text-gray-500 hover:text-primary-600 dark:hover:text-primary-400"
                  @click="
                    replyTo = { id: comment.id, author: comment.author };
                    commentInput?.focus();
                  "
                >
                  回复
                </button>
                <button
                  class="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 dark:hover:text-primary-400"
                  @click="
                    comment.isLiked = !comment.isLiked;
                    comment.likes += comment.isLiked ? 1 : -1;
                  "
                >
                  <component
                    :is="comment.isLiked ? HeartFilled : HeartOutlined"
                  />
                  <span>{{ comment.likes }}</span>
                </button>
              </div>

              <!-- Réponses imbriquées -->
              <div
                v-if="comment.replies?.length"
                class="mt-4 space-y-4 pl-4 border-l-2 border-gray-200 dark:border-gray-700"
              >
                <div
                  v-for="reply in comment.replies"
                  :key="reply.id"
                  class="flex items-start gap-4"
                >
                  <ChineseAvatar :seed="reply.author" size="sm" />
                  <div class="flex-1">
                    <div class="flex items-center justify-between">
                      <span class="font-medium text-gray-900 dark:text-white">{{
                        reply.author
                      }}</span>
                      <span class="text-sm text-gray-500">{{
                        reply.date
                      }}</span>
                    </div>
                    <p class="mt-2 text-gray-600 dark:text-gray-300">
                      <span v-if="reply.mentionedUser" class="text-primary-600"
                        >@{{ reply.mentionedUser }}
                      </span>
                      {{ reply.content }}
                    </p>
                    <div class="flex items-center gap-4 mt-2">
                      <button
                        class="text-sm text-gray-500 hover:text-primary-600 dark:hover:text-primary-400"
                        @click="
                          replyTo = { id: comment.id, author: reply.author };
                          commentInput?.focus();
                        "
                      >
                        回复
                      </button>
                      <button
                        class="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 dark:hover:text-primary-400"
                        @click="
                          reply.isLiked = !reply.isLiked;
                          reply.likes += reply.isLiked ? 1 : -1;
                        "
                      >
                        <component
                          :is="reply.isLiked ? HeartFilled : HeartOutlined"
                        />
                        <span>{{ reply.likes }}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de partage -->
    <div
      v-if="showShareModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      @click.self="showShareModal = false"
    >
      <div class="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold text-gray-900 dark:text-white">
            分享到
          </h3>
          <button
            class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
            @click="showShareModal = false"
          >
            ✕
          </button>
        </div>

        <div class="grid grid-cols-2 gap-4 mb-6">
          <button
            class="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            @click="sharePost('wechat')"
          >
            <WechatOutlined class="text-3xl text-green-600" />
            <span>微信</span>
            <span class="text-xs text-gray-500">扫码分享</span>
          </button>

          <button
            class="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            @click="sharePost('weibo')"
          >
            <WeiboOutlined class="text-3xl text-red-600" />
            <span>微博</span>
            <span class="text-xs text-gray-500">一键分享</span>
          </button>
        </div>

        <div class="border-t border-gray-200 dark:border-gray-700 pt-4">
          <div
            class="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
          >
            <input
              type="text"
              :value="shareUrl"
              readonly
              class="flex-1 bg-transparent border-none focus:ring-0 text-sm text-gray-600 dark:text-gray-300"
            />
            <button
              class="px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm transition-colors"
              @click="copyShareLink"
            >
              复制链接
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal d'image -->
    <div
      v-if="showImageModal && selectedImage"
      class="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
      @click.self="showImageModal = false"
    >
      <div class="max-w-4xl w-full mx-4">
        <img
          :src="selectedImage.url"
          :alt="selectedImage.caption"
          class="w-full h-auto max-h-[80vh] object-contain rounded-lg"
        />
        <p class="text-white text-center mt-4">{{ selectedImage.caption }}</p>
      </div>
    </div>
  </div>
</template>

<style>
.prose {
  color: rgb(75 85 99);
}

.dark .prose {
  color: rgb(209 213 219);
}

.prose pre {
  background-color: rgb(243 244 246);
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
}

.dark .prose pre {
  background-color: rgb(55 65 81);
}

.reaction-float-animation {
  animation: floatUp 1s ease-out forwards;
}

@keyframes floatUp {
  0% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -20px);
  }
}

.share-option {
  transition: all 0.3s ease;
}

.share-option:hover {
  transform: translateY(-2px);
}

.image-zoom-enter-active,
.image-zoom-leave-active {
  transition: all 0.3s ease;
}

.image-zoom-enter-from,
.image-zoom-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.expert-tip {
  transition: all 0.3s ease;
}

.expert-tip:hover {
  transform: translateX(8px);
}
</style>
