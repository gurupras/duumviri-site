<script setup lang="ts">
import { withBase } from 'vitepress'
import Footage from './Footage.vue'
import Frieze from './Frieze.vue'
import GameIcon from './GameIcon.vue'

const shared = [
  { icon: 'ancient-columns', title: 'One city', text: 'Both of you build, manage labour and trade, and answer imperial requests.' },
  { icon: 'two-coins', title: 'One treasury', text: 'You both spend from the same funds.' },
  { icon: 'roman-shield', title: 'One army', text: 'When the city is attacked, either of you can command the legions.' },
  { icon: 'sundial', title: 'One clock', text: 'Pause, game speed and map rotation apply to both screens.' },
  { icon: 'backward-time', title: 'Your own undo', text: 'Each of you can undo your own last build, not your partner’s.' },
  { icon: 'open-gate', title: 'Join at any time', text: 'The host can start alone and let the other player in later. A player who leaves can come back.' }
] as const

const release = 'https://github.com/gurupras/duumviri/releases/latest/download/'
const downloads = [
  { system: 'Windows', detail: '64-bit', file: 'duumviri-windows-x64.zip' },
  { system: 'Linux', detail: 'x86-64', file: 'duumviri-linux-x86_64.zip' },
  { system: 'macOS', detail: 'Intel and Apple silicon', file: 'duumviri-macos-universal.zip' }
]
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="wrap">
        <header>
          <div>
            <h1>Duumviri</h1>
            <p class="motto">Two players, one city</p>
          </div>
          <div class="pitch">
            <p>Duumviri adds co-op to Caesar III. You and a friend run the same city at the same time, each on your own computer.</p>
            <div class="actions">
              <a class="button primary" href="#download"><GameIcon name="cloud-download" />Download</a>
              <a class="button" :href="withBase('/play')">How to play together</a>
            </div>
          </div>
        </header>
        <Footage name="town" eager label="Two players’ screens side by side as a new town is laid out">
          Both players’ screens as a town is laid out. This is a recorded game, replayed on two connected copies of Duumviri with the building split between them.
        </Footage>
      </div>
    </section>

    <Frieze />

    <section class="band">
      <div class="wrap">
        <h2>What the two of you share</h2>
        <p class="lead">The name comes from the <a href="https://en.wikipedia.org/wiki/Duumviri" target="_blank" rel="noopener">duumviri</a>, magistrates who governed Roman towns in pairs.</p>
        <ul class="shared">
          <li v-for="item in shared" :key="item.title">
            <span class="stone"><GameIcon :name="item.icon" /></span>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="band alt">
      <div class="wrap split">
        <div>
          <span class="stone"><GameIcon name="pointing" /></span>
          <h2>See where your partner points</h2>
          <p>The tile under your partner’s mouse is tinted on your screen, with their name above it if they have set one. Each of you scrolls the map on your own.</p>
        </div>
        <figure>
          <img :src="withBase('/media/partner.webp')" width="640" height="420" loading="lazy" alt="Farms and a plaza, with a tinted tile labelled Player 2 showing where the other player points" />
        </figure>
      </div>
    </section>

    <section class="band sea">
      <div class="wrap">
        <span class="stone"><GameIcon name="brick-wall" /></span>
        <h2>Build the same wall</h2>
        <p class="lead">You can work next to each other on one stretch of wall or at opposite ends of the map. Whatever one of you builds shows up for the other.</p>
        <Footage name="wall" label="Both players adding towers and roads along one long city wall">
          Player 1 and Player 2 adding towers to one wall.
        </Footage>
      </div>
    </section>

    <section class="band">
      <div class="wrap split reverse">
        <div>
          <span class="stone"><GameIcon name="shaking-hands" /></span>
          <h2>How to join a game</h2>
          <ol class="steps">
            <li><strong>One of you hosts.</strong> In the main menu, choose Play together, then Host a game.</li>
            <li><strong>Pass on the address.</strong> Tell your friend one of the addresses shown.</li>
            <li><strong>The other joins.</strong> They type it under Play together and choose Join.</li>
          </ol>
          <p>This works on a home network, or between two homes over a VPN such as Tailscale. There is no password or encryption yet, so <a :href="withBase('/play')">read this before you host</a>.</p>
        </div>
        <figure>
          <img :src="withBase('/media/join.webp')" width="480" height="440" loading="lazy" alt="The Play together screen, with buttons to host a game or join one" />
        </figure>
      </div>
    </section>

    <figure class="panorama">
      <img :src="withBase('/media/city.webp')" width="1280" height="720" loading="lazy" alt="A grown city with walls, barracks, gardens and a harbour, on both players’ screens" />
    </figure>
    <Frieze />

    <section id="download" class="band">
      <div class="wrap narrow">
        <h2>Download</h2>
        <p class="lead">You both need the same release and your own copy of Caesar III. The download has none of the game’s files.</p>
        <ul class="downloads">
          <li v-for="d in downloads" :key="d.file">
            <a :href="release + d.file">
              <GameIcon name="cloud-download" />
              <span class="system">{{ d.system }}</span>
              <span class="detail">{{ d.detail }}</span>
              <span class="file">{{ d.file }}</span>
            </a>
          </li>
        </ul>
        <p>Then <a :href="withBase('/install/')">install it</a>. There are also <a href="https://github.com/gurupras/duumviri/releases">all releases and checksums</a>, and the <a href="https://github.com/gurupras/duumviri">source code</a>.</p>
        <aside class="early">
          <h3>Early version</h3>
          <p>Players connect by address, over a home network or a VPN. Play over the internet without a VPN is still being built. macOS builds are made automatically and have not been played on a Mac yet.</p>
        </aside>
        <p class="origin">Duumviri is a fork of <a href="https://github.com/Keriew/augustus">Augustus</a>, an enhanced open-source engine for Caesar III. This fork adds two-player co-op. <a :href="withBase('/about')">About and credits</a>.</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.wrap {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
}
.wrap.narrow {
  max-width: 760px;
}

h1,
h2,
h3 {
  font-family: var(--font-display);
  font-weight: 400;
}
h2 {
  margin: 0 0 12px;
  font-size: clamp(28px, 4vw, 40px);
  line-height: 1.15;
  text-wrap: balance;
}
h3 {
  margin: 0 0 4px;
  font-size: 21px;
  line-height: 1.3;
}
p {
  margin: 0 0 14px;
  font-size: 18px;
  line-height: 1.55;
}
a:focus-visible {
  outline: 3px solid var(--orpiment);
  outline-offset: 3px;
}

.hero {
  padding: 28px 0 32px;
  color: var(--travertine);
  background: radial-gradient(ellipse at 50% 0, #1d3b66, var(--sea-deep) 75%);
}
.hero .wrap {
  max-width: 1060px;
}
.hero header {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 24px 48px;
  align-items: end;
  margin-bottom: 24px;
}
h1 {
  margin: 0;
  font-size: clamp(56px, 7.5vw, 92px);
  line-height: 0.95;
}
.motto {
  margin: 12px 0 0;
  font-family: var(--font-display);
  font-size: clamp(24px, 3vw, 34px);
  color: var(--orpiment);
}
.pitch p {
  max-width: 34em;
  font-size: 20px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 22px;
  font-weight: 700;
  font-size: 18px;
  border: 1px solid rgba(230, 225, 211, 0.55);
}
.button:hover {
  background: rgba(230, 225, 211, 0.12);
}
.button.primary {
  background: var(--cinnabar);
  border-color: var(--cinnabar);
  color: #fff;
}
.button.primary:hover {
  background: #9c2a21;
}
.button .game-icon {
  font-size: 22px;
}

.band {
  padding: 72px 0;
}
.band.alt {
  background: var(--vp-c-bg-alt);
}
.band.sea {
  color: var(--travertine);
  background: var(--sea-deep);
}
.lead {
  max-width: 38em;
  margin-bottom: 36px;
  font-size: 20px;
}

.stone {
  display: grid;
  flex: none;
  place-items: center;
  width: 60px;
  height: 60px;
  margin-bottom: 18px;
  font-size: 40px;
  color: var(--travertine);
  background: var(--cinnabar);
  box-shadow: inset 0 0 0 3px var(--cinnabar), inset 0 0 0 4px rgba(230, 225, 211, 0.55);
}

.shared {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 32px 40px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.shared li {
  display: flex;
  gap: 18px;
}
.shared .stone {
  margin: 0;
}
.shared p {
  margin: 0;
  font-size: 17px;
  color: var(--vp-c-text-2);
}

.split {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 48px;
  align-items: center;
}
.split.reverse {
  grid-template-columns: 1.2fr 1fr;
}
figure {
  margin: 0;
}
.split img {
  display: block;
  width: 100%;
  height: auto;
  border: 4px solid var(--sea-deep);
}

.steps {
  margin: 20px 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.steps li {
  position: relative;
  min-height: 40px;
  margin-bottom: 14px;
  padding-left: 54px;
  font-size: 18px;
  line-height: 1.5;
  counter-increment: step;
}
.steps li::before {
  content: counter(step, upper-roman);
  position: absolute;
  top: 2px;
  left: 0;
  width: 38px;
  height: 38px;
  font-family: var(--font-display);
  line-height: 38px;
  text-align: center;
  border: 2px solid var(--cinnabar);
}
.band p a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.panorama {
  background: var(--sea-deep);
}
.panorama img {
  display: block;
  width: 100%;
  max-width: 1280px;
  height: auto;
  margin: 0 auto;
}

.downloads {
  margin: 0 0 24px;
  padding: 0;
  list-style: none;
}
.downloads a {
  display: grid;
  grid-template-columns: auto auto 1fr;
  align-items: center;
  gap: 0 16px;
  margin-bottom: 10px;
  padding: 16px 20px;
  background: var(--vp-c-bg-elv);
  border-left: 6px solid var(--cinnabar);
}
.downloads a:hover {
  background: var(--vp-c-bg-soft);
}
.downloads .game-icon {
  grid-row: span 2;
  font-size: 34px;
  color: var(--vp-c-brand-1);
}
.downloads .system {
  font-family: var(--font-display);
  font-size: 23px;
}
.downloads .detail {
  color: var(--vp-c-text-2);
}
.downloads .file {
  grid-column: 2 / -1;
  font-size: 15px;
  color: var(--vp-c-text-3);
  overflow-wrap: anywhere;
}
.early {
  margin: 28px 0;
  padding: 18px 22px;
  border: 2px solid var(--orpiment);
}
.early p {
  margin: 0;
  font-size: 17px;
}
.origin {
  color: var(--vp-c-text-2);
  font-size: 16px;
}

/* too narrow to read two screens in one still, so show the first */
@media (max-width: 640px) {
  .panorama img {
    aspect-ratio: 8 / 9;
    object-fit: cover;
    object-position: left;
  }
}

@media (max-width: 820px) {
  .hero header,
  .split,
  .split.reverse {
    grid-template-columns: 1fr;
  }
  .band {
    padding: 52px 0;
  }
}
</style>
