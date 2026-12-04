import { computed, onMounted, ref } from 'vue'

export const releaseBase = 'https://github.com/gurupras/duumviri/releases/latest/download/'

export const downloads = [
  { id: 'windows', system: 'Windows', detail: '64-bit', file: 'duumviri-windows-x64.zip' },
  { id: 'linux', system: 'Linux', detail: 'x86-64', file: 'duumviri-linux-x86_64.zip' },
  { id: 'macos', system: 'macOS', detail: 'Intel and Apple silicon', file: 'duumviri-macos-universal.zip' }
] as const

export type SystemId = (typeof downloads)[number]['id']

// The system the visitor is on, if there is a build that runs on it. Phones,
// tablets, ChromeOS and Linux on ARM get no suggestion.
export function detectSystem(userAgent: string, touchPoints: number): SystemId | null {
  if (/Android|iPhone|iPad|iPod|CrOS|Mobile/.test(userAgent)) return null
  if (/Windows/.test(userAgent)) return 'windows'
  // an iPad asking for the desktop site calls itself a Mac
  if (/Macintosh/.test(userAgent)) return touchPoints > 1 ? null : 'macos'
  if (/Linux/.test(userAgent) && !/aarch64|arm/i.test(userAgent)) return 'linux'
  return null
}

// Empty until the page is in the browser, so the built page suggests nothing
export function useDownloads() {
  const id = ref<SystemId | null>(null)
  onMounted(() => {
    id.value = detectSystem(navigator.userAgent, navigator.maxTouchPoints)
  })
  const suggested = computed(() => downloads.find(d => d.id === id.value))
  const others = computed(() => downloads.filter(d => d.id !== id.value))
  return { suggested, others }
}
