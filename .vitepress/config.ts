import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en-US',
  base: '/duumviri-site/',
  title: 'Duumviri',
  description: 'Two-player co-op for Caesar III: govern one city together.',
  cleanUrls: true,
  srcExclude: ['README.md'],
  head: [['link', { rel: 'icon', href: '/duumviri-site/icon.svg', type: 'image/svg+xml' }]],

  themeConfig: {
    nav: [
      { text: 'Download', link: '/download' },
      { text: 'Install', link: '/install/' },
      { text: 'Play together', link: '/play' },
      { text: 'Play server', link: '/server' }
    ],
    sidebar: [
      {
        text: 'Duumviri',
        items: [
          { text: 'Download', link: '/download' },
          { text: 'Install', link: '/install/' },
          { text: 'Play together', link: '/play' },
          { text: 'Play server', link: '/server' },
          { text: 'About and credits', link: '/about' }
        ]
      }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/gurupras/duumviri' }],
    footer: {
      message: 'Free software under the AGPL-3.0. Not affiliated with the owners of Caesar III.'
    },
    search: { provider: 'local' }
  }
})
