<script setup lang="ts">
// A band of tesserae: blue from the left, gold from the right, set into each other in the middle.
const columns = 200
const rows = 3
const size = 12
const blue = ['#6fc0ee', '#4f9fd0', '#3b82b4', '#8bcdf0']
const gold = ['#f0b13a', '#e0a82e', '#c58f1f', '#f4c264']

// A fixed sequence, so the server and the browser lay the same stones
function noise(n: number) {
  const x = Math.sin(n * 91.7 + 13.1) * 43758.5453
  return x - Math.floor(x)
}

const tiles = Array.from({ length: columns * rows }, (_, i) => {
  const column = Math.floor(i / rows)
  const row = i % rows
  const mix = (column - columns / 2) / 24 + 0.5
  const shades = noise(i) < mix ? gold : blue
  return {
    x: column * size + (noise(i + 7000) - 0.5),
    y: row * size + (noise(i + 9000) - 0.5),
    fill: shades[Math.floor(noise(i + 3000) * shades.length)]
  }
})
</script>

<template>
  <svg class="frieze" :viewBox="`0 0 ${columns * size} ${rows * size}`" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect v-for="(t, i) in tiles" :key="i" :x="t.x + 1" :y="t.y + 1" :width="size - 2" :height="size - 2" :fill="t.fill" />
  </svg>
</template>

<style scoped>
.frieze {
  display: block;
  width: 100%;
  height: 36px;
  background: var(--sea-deep);
}
</style>
