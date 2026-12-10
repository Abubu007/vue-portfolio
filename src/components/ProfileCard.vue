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
      <img :src="doodle" width="1448" height="1086" alt="城市上空，哥吉拉的藍色吐息與三頭基多拉的閃電相撞，摩斯拉飛過，金剛在一旁擋住碎石。">
      <figcaption aria-hidden="true">made of doodles! ↖</figcaption>
    </figure>
  </section>
</template>
