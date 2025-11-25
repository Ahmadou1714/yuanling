<script setup lang="ts">
import html2canvas from "html2canvas";
import { onMounted, ref } from "vue";
import ChinesePlaceholder from "./ChinesePlaceholder.vue";

const placeholderRef = ref<HTMLElement | null>(null);
const imageUrl = ref("");

onMounted(async () => {
  if (placeholderRef.value) {
    const canvas = await html2canvas(placeholderRef.value);
    imageUrl.value = canvas.toDataURL("image/jpeg", 0.8);
  }
});
</script>

<template>
  <div>
    <div ref="placeholderRef" class="hidden">
      <ChinesePlaceholder type="challenge" size="lg" />
    </div>
    <img v-if="imageUrl" :src="imageUrl" alt="Placeholder" class="w-full h-auto" />
  </div>
</template>
