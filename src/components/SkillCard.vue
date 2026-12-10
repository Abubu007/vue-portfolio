<script setup>
defineProps({ skill: { type: Object, required: true } })
</script>

<template>
  <article class="card skill">
    <span class="skill-icon" aria-hidden="true">{{ skill.icon }}</span>
    <h2>{{ skill.name }}</h2>
    <p>{{ skill.description }}</p>
  </article>
</template>
