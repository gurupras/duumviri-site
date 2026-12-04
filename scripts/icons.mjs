// Copies the few game-icons the site uses into .vitepress/theme/icons.json.
// Run `npm run icons` after changing the list; credit new authors on the About page.
import { readFileSync, writeFileSync } from 'node:fs'

const names = [
  'ancient-columns', 'two-coins', 'roman-shield', 'sundial', 'backward-time', 'open-gate',
  'pointing', 'brick-wall', 'cloud-download', 'trowel', 'shaking-hands', 'server-rack',
  'scroll-unfurled'
]
const set = JSON.parse(readFileSync(new URL('../node_modules/@iconify-json/game-icons/icons.json', import.meta.url)))
const icons = {}
for (const name of names) {
  if (!set.icons[name]) throw new Error(`no icon called ${name}`)
  icons[name] = set.icons[name].body
}
writeFileSync(new URL('../.vitepress/theme/icons.json', import.meta.url), JSON.stringify(icons, null, 1) + '\n')
