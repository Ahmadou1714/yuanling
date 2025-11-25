<script setup lang="ts">
import { PictureOutlined } from "@ant-design/icons-vue";
import { ref } from "vue";

interface Props {
  isOpen: boolean;
}

interface Emits {
  (e: "close"): void;
  (
    e: "submit",
    post: {
      title: string;
      content: string;
      region: string;
      type: "food" | "culture" | "challenge";
    }
  ): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();

const title = ref("");
const content = ref("");
const selectedRegion = ref("");
const selectedType = ref<"food" | "culture" | "challenge">("food");

const regions = [
  { id: "north", name: "华北地区" },
  { id: "south", name: "华南地区" },
  { id: "east", name: "华东地区" },
  { id: "west", name: "西部地区" },
  { id: "central", name: "中部地区" },
];

const types = [
  { id: "food", name: "美食" },
  { id: "culture", name: "文化" },
  { id: "challenge", name: "挑战" },
];

function handleSubmit() {
  if (!title.value || !content.value || !selectedRegion.value) return;

  emit("submit", {
    title: title.value,
    content: content.value,
    region: selectedRegion.value,
    type: selectedType.value,
  });

  // Réinitialiser le formulaire
  title.value = "";
  content.value = "";
  selectedRegion.value = "";
  selectedType.value = "food";
}
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50"
    @click.self="emit('close')"
  >
    <div
      class="bg-white dark:bg-gray-800 rounded-t-xl md:rounded-xl w-full max-h-[95vh] md:max-h-[90vh] md:max-w-2xl flex flex-col"
    >
      <!-- Header -->
      <div
        class="flex-shrink-0 bg-white dark:bg-gray-800 px-4 md:px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between"
      >
        <h2 class="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">发布新话题</h2>
        <button class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full" @click="emit('close')">✕</button>
      </div>

      <!-- Formulaire -->
      <div class="flex-1 p-4 md:p-6 overflow-y-auto">
        <form @submit.prevent="handleSubmit" class="space-y-4 md:space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">标题</label>
            <input
              v-model="title"
              type="text"
              class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              placeholder="请输入标题..."
              required
            />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">地区</label>
              <select
                v-model="selectedRegion"
                class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="" disabled>选择地区</option>
                <option v-for="region in regions" :key="region.id" :value="region.id">
                  {{ region.name }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">类型</label>
              <select
                v-model="selectedType"
                class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              >
                <option v-for="type in types" :key="type.id" :value="type.id">
                  {{ type.name }}
                </option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">内容</label>
            <textarea
              v-model="content"
              rows="6"
              class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 resize-none"
              placeholder="分享你的故事..."
              required
            ></textarea>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">添加图片</label>
            <div
              class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 text-center hover:border-primary-500 transition-colors cursor-pointer"
            >
              <PictureOutlined class="text-2xl text-gray-400 mb-2" />
              <p class="text-sm text-gray-500">点击或拖拽上传图片</p>
            </div>
          </div>
        </form>
      </div>

      <!-- Footer avec boutons -->
      <div
        class="flex-shrink-0 bg-white dark:bg-gray-800 px-4 md:px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex gap-3 justify-end"
      >
        <button
          class="px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          @click="emit('close')"
        >
          取消
        </button>
        <button
          class="px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50"
          :disabled="!title || !content || !selectedRegion"
          @click="handleSubmit"
        >
          发布
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
@media (max-width: 768px) {
  .fixed {
    touch-action: none;
  }
}
</style>
