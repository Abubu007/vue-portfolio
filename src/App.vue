<script setup>
import NavBar from './components/NavBar.vue'
import { profile } from './data.js'
</script>

<template>
  <a class="skip" href="#main" @click.prevent="$refs.main.focus()">跳至主要內容</a>
  <NavBar />
  <main ref="main" id="main" class="wrap" tabindex="-1">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in"><component :is="Component" /></Transition>
    </RouterView>
  </main>
  <footer class="wrap footer">
    <span>© {{ new Date().getFullYear() }} {{ profile.name }}</span>
    <span>{{ profile.demo ? 'Vue 作業 · 範例內容' : 'Vue 個人作品集' }}</span>
  </footer>
</template>
