<script setup>
import doodle from '../assets/sketchbook.png'
defineProps({ profile: { type: Object, required: true } })
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">{{ profile.role }}</p>
      <h1>嗨，我是<span>{{ profile.name }}</span>。</h1>
      <p class="lede">{{ profile.bio }}</p>
      <div class="actions">
        <RouterLink class="button primary" to="/projects">瀏覽作品 <span aria-hidden="true">↗</span></RouterLink>
        <RouterLink class="button" to="/skills">了解我的技能</RouterLink>
      </div>
    </div>
    <figure class="hero-art">
      <img :src="doodle" width="1448" height="1086" alt="拿著筆電大笑的塗鴉角色，周圍是青蛙、粉紅貓、星星和色票。">
      <figcaption aria-hidden="true">made of doodles! ↖</figcaption>
    </figure>
  </section>
</template>
