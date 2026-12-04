<script setup lang="ts">
// The builds, with the one for the visitor's system put first and made large
import GameIcon from './GameIcon.vue'
import { releaseBase, useDownloads } from '../downloads'

const { suggested, others } = useDownloads()
</script>

<template>
  <div class="downloads">
    <a v-if="suggested" class="suggested" :href="releaseBase + suggested.file">
      <GameIcon name="cloud-download" />
      <span class="system">Download for {{ suggested.system }}</span>
      <span class="file">{{ suggested.detail }} · {{ suggested.file }}</span>
    </a>
    <p v-if="suggested" class="heading">Other systems</p>
    <ul>
      <li v-for="d in others" :key="d.file">
        <a :href="releaseBase + d.file">
          <GameIcon name="cloud-download" />
          <span class="system">{{ d.system }}</span>
          <span class="detail">{{ d.detail }}</span>
          <span class="file">{{ d.file }}</span>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.downloads {
  margin: 0 0 24px;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  margin: 0 0 10px;
}
a {
  display: grid;
  grid-template-columns: auto auto 1fr;
  align-items: center;
  gap: 0 16px;
  padding: 16px 20px;
  color: var(--vp-c-text-1);
  font-weight: 400;
  text-decoration: none;
  background: var(--vp-c-bg-elv);
  border-left: 6px solid var(--cinnabar);
}
a:hover {
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
}
a:focus-visible {
  outline: 3px solid var(--orpiment);
  outline-offset: 3px;
}
.game-icon {
  grid-row: span 2;
  font-size: 34px;
  color: var(--vp-c-brand-1);
}
.system {
  font-family: var(--font-display);
  font-size: 23px;
}
.detail {
  color: var(--vp-c-text-2);
}
.file {
  grid-column: 2 / -1;
  font-size: 15px;
  color: var(--vp-c-text-3);
  overflow-wrap: anywhere;
}
a.suggested {
  grid-template-columns: auto 1fr;
  gap: 4px 22px;
  margin-bottom: 22px;
  padding: 26px 28px;
  color: #fff;
  background: var(--cinnabar);
  border: 0;
}
a.suggested:hover {
  color: #fff;
  background: #9c2a21;
}
.suggested .game-icon {
  font-size: 52px;
  color: #fff;
}
.suggested .system {
  font-size: clamp(24px, 4.5vw, 32px);
  line-height: 1.2;
}
.suggested .file {
  grid-column: 2;
  color: rgba(255, 255, 255, 0.85);
}
.downloads .heading {
  margin: 0 0 10px;
  font-size: 16px;
  color: var(--vp-c-text-2);
}
</style>
