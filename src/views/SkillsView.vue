<script setup>
import SkillCard from '../components/SkillCard.vue'
import { skills } from '../data.js'
</script>

<template>
  <section class="listing">
    <h1>我的技能</h1>
    <p class="lede">我用這些技術把構想做成可以操作的網頁。</p>
    <div class="grid">
      <SkillCard v-for="skill in skills" :key="skill.name" :skill="skill" />
    </div>
  </section>
</template>
