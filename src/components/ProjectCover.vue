<script setup>
defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <div class="cover" :class="project.theme" aria-hidden="true">
    <div class="cover-frame"><span>{{ project.visual }}</span><i>☆</i><i>↗</i><i>!!</i></div>
  </div>
</template>
