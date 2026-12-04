<script setup lang="ts">
// A short silent clip of both players' screens: side by side on wide windows,
// one above the other on narrow ones. It plays while in view, unless the visitor
// prefers reduced motion or has paused it.
import { onMounted, onBeforeUnmount, ref, nextTick } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{ name: string; label: string; eager?: boolean }>()
const narrowQuery = '(max-width: 640px)'
const video = ref<HTMLVideoElement>()
const shape = ref<'wide' | 'tall' | ''>('')
const playing = ref(false)
// nothing is fetched for a clip until the visitor gets near it
const near = ref(false)
let wanted = true
let visible = false
let observer: IntersectionObserver | undefined
let loader: IntersectionObserver | undefined
let narrow: MediaQueryList | undefined

const file = (s: string, type: string) => withBase(`/media/${props.name}-${s}.${type}`)

function update() {
  const v = video.value
  if (!v) return
  if (wanted && visible) v.play().catch(() => {})
  else v.pause()
}

function toggle() {
  wanted = !playing.value
  visible = true
  if (near.value) update()
  else pick()
}

async function pick() {
  near.value = true
  shape.value = narrow!.matches ? 'tall' : 'wide'
  await nextTick()
  video.value?.load()
  update()
}

onMounted(() => {
  wanted = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  narrow = window.matchMedia(narrowQuery)
  narrow.addEventListener('change', reshape)
  loader = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    loader!.disconnect()
    if (!near.value) pick()
  }, { rootMargin: '300px' })
  if (!props.eager) loader.observe(video.value!)
  observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  }, { threshold: 0.25 })
  observer.observe(video.value!)
  if (props.eager) pick()
})

function reshape() {
  if (near.value) pick()
}

onBeforeUnmount(() => {
  observer?.disconnect()
  loader?.disconnect()
  narrow?.removeEventListener('change', reshape)
})
</script>

<template>
  <figure class="footage">
    <div class="screen">
      <video
        ref="video"
        :class="shape"
        muted
        loop
        playsinline
        :preload="eager ? 'auto' : 'metadata'"
        :poster="shape ? file(shape, 'webp') : undefined"
        :aria-label="label"
        @play="playing = true"
        @pause="playing = false"
      >
        <template v-if="shape">
          <source :key="shape + 'mp4'" :src="file(shape, 'mp4')" type="video/mp4" />
          <source :key="shape + 'webm'" :src="file(shape, 'webm')" type="video/webm" />
        </template>
      </video>
      <button type="button" class="toggle" @click="toggle">{{ playing ? 'Pause' : 'Play' }}</button>
    </div>
    <figcaption><slot /></figcaption>
  </figure>
</template>

<style scoped>
.footage {
  margin: 0;
}
.screen {
  position: relative;
  /* one edge for each player */
  padding: 4px;
  background: linear-gradient(90deg, var(--player-one) 50%, var(--player-two) 50%);
}
video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  background: var(--sea-deep);
}
video.tall {
  aspect-ratio: 640 / 1046;
}
@media (max-width: 640px) {
  .screen {
    background: linear-gradient(180deg, var(--player-one) 50%, var(--player-two) 50%);
  }
  video {
    aspect-ratio: 640 / 1046;
  }
}
.toggle {
  position: absolute;
  right: 12px;
  top: 12px;
  min-width: 64px;
  padding: 4px 12px;
  font-weight: 700;
  font-size: 14px;
  color: var(--travertine);
  background: rgba(14, 31, 57, 0.85);
  border: 1px solid rgba(230, 225, 211, 0.5);
}
.toggle:hover {
  background: var(--sea-deep);
}
.toggle:focus-visible {
  outline: 3px solid var(--orpiment);
  outline-offset: 2px;
}
figcaption {
  margin-top: 10px;
  font-size: 15px;
  line-height: 1.45;
  opacity: 0.85;
}
</style>
