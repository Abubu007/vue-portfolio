<script setup>
import ProjectCover from './ProjectCover.vue'

defineProps({
  project: { type: Object, required: true },
  saved: Boolean,
})
const emit = defineEmits(['view-detail', 'toggle-saved'])
</script>

<template>
  <article class="card project">
    <ProjectCover :project="project" />
    <div class="project-body">
      <p class="eyebrow">{{ project.category }}</p>
      <h2>{{ project.title }}</h2>
      <p>{{ project.summary }}</p>
      <div class="actions">
        <button class="button primary" @click="emit('view-detail', project.id)">查看作品 <span aria-hidden="true">↗</span></button>
        <button class="button favorite" :aria-pressed="saved" :aria-label="'收藏 ' + project.title" @click="emit('toggle-saved', project.id)">{{ saved ? '♥' : '♡' }}</button>
      </div>
    </div>
  </article>
</template>
