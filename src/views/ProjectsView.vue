<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data.js'

const router = useRouter()
const filter = ref('全部')
const filters = ['全部', ...new Set(projects.map(project => project.category)), '已收藏']
const storageKey = 'vue-portfolio-favorites'
const saved = ref(loadSaved())

function loadSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(ids) ? projects.filter(project => ids.includes(project.id)).map(project => project.id) : []
  } catch {
    return []
  }
}

watch(saved, ids => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(ids))
  } catch {
    // 收藏在目前頁面仍可使用。
  }
})

const visibleProjects = computed(() => projects.filter(project => {
  if (filter.value === '全部') return true
  if (filter.value === '已收藏') return saved.value.includes(project.id)
  return project.category === filter.value
}))

function toggleSaved(id) {
  saved.value = saved.value.includes(id) ? saved.value.filter(item => item !== id) : [...saved.value, id]
}

function openProject(id) {
  router.push({ name: 'project-detail', params: { id } })
}
</script>

<template>
  <section class="listing">
    <h1>我的作品</h1>
    <p class="lede">從景點網站到日常工具，看看每個練習如何從構想變成介面。</p>
    <div class="filter-row">
      <div class="actions" role="group" aria-label="作品篩選">
        <button v-for="option in filters" :key="option" class="button" :aria-pressed="filter === option" @click="filter = option">{{ option }}</button>
      </div>
      <span class="count" aria-live="polite">已收藏 {{ saved.length }} 件</span>
    </div>
    <div v-if="visibleProjects.length" class="grid">
      <ProjectCard v-for="project in visibleProjects" :key="project.id"
        :project="project" :saved="saved.includes(project.id)"
        @view-detail="openProject" @toggle-saved="toggleSaved" />
    </div>
    <p v-else class="card empty">收藏喜歡的作品，就能在這裡找到它們。</p>
  </section>
</template>
