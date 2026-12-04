import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import '@fontsource/marcellus/latin-400.css'
import '@fontsource/alegreya-sans/latin-400.css'
import '@fontsource/alegreya-sans/latin-500.css'
import '@fontsource/alegreya-sans/latin-700.css'
import './style.css'
import Downloads from './components/Downloads.vue'
import GameIcon from './components/GameIcon.vue'
import Home from './components/Home.vue'
import PageIcon from './components/PageIcon.vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-before': () => h(PageIcon) }),
  enhanceApp({ app }) {
    app.component('Downloads', Downloads)
    app.component('GameIcon', GameIcon)
    app.component('Home', Home)
  }
} satisfies Theme
