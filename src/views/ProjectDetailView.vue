<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ProjectDetail from '../components/ProjectDetail.vue'
import { projects } from '../data.js'

const route = useRoute()
const project = computed(() => projects.find(item => item.id === route.params.id))
</script>

<template>
  <section class="listing detail-page">
    <RouterLink class="back" to="/projects">← 回到作品列表</RouterLink>
    <ProjectDetail v-if="project" :project="project" />
    <div v-else><h1>找不到這個作品</h1><p>請從作品列表選擇要瀏覽的項目。</p></div>
  </section>
</template>
