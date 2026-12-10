<script setup>
import ProjectCover from './ProjectCover.vue'
defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article class="detail">
    <p class="eyebrow">{{ project.category }}</p>
    <h1>{{ project.title }}</h1>
    <p class="lede">{{ project.summary }}</p>
    <ProjectCover :project="project" />
    <h2>作品介紹</h2>
    <p>{{ project.description }}</p>
    <ul class="tags" aria-label="使用技術"><li v-for="tag in project.tags" :key="tag">{{ tag }}</li></ul>
    <div v-if="project.github || project.demo" class="actions">
      <a v-if="project.github" class="button" :href="project.github">GitHub</a>
      <a v-if="project.demo" class="button primary" :href="project.demo">試用作品</a>
    </div>
  </article>
</template>
