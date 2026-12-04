<script setup lang="ts">
// Icons from game-icons.net (CC BY 3.0), credited on the About page.
import icons from '../icons.json'

defineProps<{ name: keyof typeof icons }>()
</script>

<template>
  <svg class="game-icon" viewBox="0 0 512 512" width="1em" height="1em" aria-hidden="true" v-html="icons[name]" />
</template>

<style scoped>
.game-icon {
  display: inline-block;
  vertical-align: -0.125em;
  flex: none;
}
</style>
