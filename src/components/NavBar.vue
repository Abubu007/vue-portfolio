<template>
  <header class="top">
    <nav class="wrap nav" aria-label="主要導覽">
      <RouterLink class="brand" to="/"><span aria-hidden="true">&lt;/&gt;</span> 前端作品集</RouterLink>
      <div class="nav-links">
        <RouterLink to="/">首頁</RouterLink>
        <RouterLink to="/skills">技能</RouterLink>
        <RouterLink to="/projects" :class="{ 'section-active': $route.name === 'project-detail' }">作品</RouterLink>
      </div>
    </nav>
  </header>
</template>
