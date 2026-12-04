<script setup lang="ts">
import { useData } from 'vitepress'
import GameIcon from './GameIcon.vue'

const { frontmatter } = useData()
</script>

<template>
  <div v-if="frontmatter.icon" class="page-icon">
    <GameIcon :name="frontmatter.icon" />
  </div>
</template>

<style scoped>
.page-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  margin-bottom: 18px;
  font-size: 42px;
  color: var(--travertine);
  background: var(--cinnabar);
  box-shadow: inset 0 0 0 3px var(--cinnabar), inset 0 0 0 4px rgba(230, 225, 211, 0.55);
}
</style>
