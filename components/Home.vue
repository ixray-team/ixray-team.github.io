<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import Video from './Video.vue'
import VkArticleWidget from './VkArticleWidget.vue'
import { data as release } from './release.data.mts'
import { data as mods } from './homeMods.data.mts'
import enCopy from '../docs/main/en/home.json'
import ruCopy from '../docs/main/ru/home.json'

interface NewsItem {
  title: string
  text: string
  href?: string
  icon?: string
  image?: string // скриншот над текстом, например "/home/pbr.webp"
  games?: { id: string; title: string }[]
  wide?: boolean
}

const icons: Record<string, string> = {
  download: 'M12 4v12M7 11l5 5 5-5M5 20h14',
  install: 'M9 3.5h6v3H9zM9 5H6v15.500h12V5h-3M9 11.500h6M9 15.500h4',
  catalog: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  start: 'M6 21V4M6 5h12l-2.500 4L18 13H6',
  editors: 'M12 3 4 7.500v9L12 21l8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9',
  code: 'm8 7-5 5 5 5M16 7l5 5-5 5M13.500 4.500l-3 15',
  gamepad: 'M7 7h10a5 5 0 0 1 4.900 6l-.7 3.400a2.600 2.600 0 0 1-4.500 1.200L14.500 15h-5l-2.200 2.600a2.600 2.600 0 0 1-4.500-1.200L2.100 13A5 5 0 0 1 7 7ZM8 9.500v3M6.500 11h3M15.500 11h.01M17.500 11h.01',
  pda: 'M6 3h12v18H6zM9 6h6v8H9zM10 17.500h4',
  threads: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  weapon: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM12 2v6M12 16v6M2 12h6M16 12h6',
}

// Simple Icons, CC0
const brandIcons: Record<string, string> = {
  telegram: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12a12 12 0 0 0 12-12A12 12 0 0 0 12 0zm4.962 7.224c.1-.002.321.023.465.14a.5.5 0 0 1 .171.325c.016.093.036.306.02.472c-.18 1.898-.962 6.502-1.36 8.627c-.168.9-.499 1.201-.82 1.23c-.696.065-1.225-.46-1.9-.902c-1.056-.693-1.653-1.124-2.678-1.8c-1.185-.78-.417-1.21.258-1.91c.177-.184 3.247-2.977 3.307-3.23c.007-.032.014-.15-.056-.212s-.174-.041-.249-.024q-.159.037-5.061 3.345q-.72.495-1.302.48c-.428-.008-1.252-.241-1.865-.44c-.752-.245-1.349-.374-1.297-.789q.04-.324.893-.663q5.247-2.286 6.998-3.014c3.332-1.386 4.025-1.627 4.476-1.635',
  discord: 'M20.317 4.37a19.8 19.8 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.3 18.3 0 0 0-5.487 0a13 13 0 0 0-.617-1.25a.08.08 0 0 0-.079-.037A19.7 19.7 0 0 0 3.677 4.37a.1.1 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.08.08 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.08.08 0 0 0 .084-.028a14 14 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13 13 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10 10 0 0 0 .372-.292a.07.07 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.07.07 0 0 1 .078.01q.181.149.373.292a.077.077 0 0 1-.006.127a12.3 12.3 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.08.08 0 0 0 .084.028a19.8 19.8 0 0 0 6.002-3.03a.08.08 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.03M8.02 15.33c-1.182 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418m7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418',
  github: 'M12 .297c-6.63 0-12 5.373-12 12c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577c0-.285-.01-1.04-.015-2.04c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729c1.205.084 1.838 1.236 1.838 1.236c1.07 1.835 2.809 1.305 3.495.998c.108-.776.417-1.305.76-1.605c-2.665-.3-5.466-1.332-5.466-5.93c0-1.31.465-2.38 1.235-3.22c-.135-.303-.54-1.523.105-3.176c0 0 1.005-.322 3.3 1.23c.96-.267 1.98-.399 3-.405c1.02.006 2.04.138 3 .405c2.28-1.552 3.285-1.23 3.285-1.23c.645 1.653.24 2.873.12 3.176c.765.84 1.23 1.91 1.23 3.22c0 4.61-2.805 5.625-5.475 5.92c.42.36.81 1.096.81 2.22c0 1.606-.015 2.896-.015 3.286c0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  boosty: 'M2.661 14.337L6.801 0h6.362L11.88 4.444l-.038.077l-3.378 11.733h3.15q-1.982 4.934-3.086 7.733c-5.816-.063-7.442-4.228-6.02-9.155M8.554 24l7.67-11.035h-3.25l2.83-7.073c4.852.508 7.137 4.33 5.791 8.952C20.16 19.81 14.344 24 8.68 24h-.127z',
}

const { lang } = useData()
const isEnglish = computed(() => lang.value.startsWith('en'))
const copy = computed(() => (isEnglish.value ? enCopy : ruCopy))
const news = computed<NewsItem[]>(() => copy.value.news.items)
const homeMods = computed(() => mods[isEnglish.value ? 'en' : 'ru'])
const version = release?.tag_name.replace(/^r(?=\d)/, '') ?? ''
</script>

<template>
  <div class="home">
    <header class="home-hero">
      <div>
        <h1>{{ copy.title }}</h1>
        <p class="home-lead">{{ copy.lead }}</p>
        <div class="home-actions">
          <a class="home-button home-button--main" :href="withBase(copy.downloadHref)">
            {{ copy.download }} {{ version }}
          </a>
          <a class="home-button" :href="withBase(copy.docsHref)">{{ copy.docs }}</a>
        </div>
      </div>
      <Video :url="copy.video.url" :title="copy.video.title" />
    </header>

    <section>
      <div class="home-heading">
        <h2>{{ copy.news.title }}</h2>
        <a :href="copy.news.allHref">{{ copy.news.all }}</a>
      </div>
      <div class="home-news">
        <component
          :is="item.href ? 'a' : 'div'"
          v-for="item in news"
          :key="item.title"
          class="home-card home-tile"
          :class="{ 'home-tile--wide': item.wide }"
          :href="item.href && withBase(item.href)"
        >
          <img v-if="item.image" class="home-tile__shot" :src="withBase(item.image)" alt="" loading="lazy" />
          <ul v-if="item.games" class="home-tile__games">
            <li v-for="game in item.games" :key="game.id">
              <img :src="withBase(`/games/${game.id}.png`)" alt="" width="44" height="44" />
              {{ game.title }}
            </li>
          </ul>
          <h3>
            <svg v-if="item.icon && !item.image" class="home-tile__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path :d="icons[item.icon]" />
            </svg>
            {{ item.title }}
          </h3>
          <p>{{ item.text }}</p>
        </component>
      </div>
    </section>

    <section>
      <div class="home-heading">
        <h2>{{ copy.start.title }}</h2>
      </div>
      <div class="home-start">
        <div v-for="item in copy.start.items" :key="item.title" class="home-card home-path">
          <h3>{{ item.title }}</h3>
          <ul>
            <li v-for="link in item.links" :key="link.href">
              <a :href="withBase(link.href)">
                <svg class="home-path__icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[link.icon]" /></svg>
                <span>{{ link.text }}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section>
      <div class="home-heading">
        <h2>{{ copy.mods.title }}</h2>
        <a :href="withBase(copy.mods.allHref)">
          {{ copy.mods.all.replace('{total}', String(homeMods.total)) }}
        </a>
      </div>
      <div class="home-mods">
        <a v-for="mod in homeMods.latest" :key="mod.id" class="home-mod" :href="mod.link" target="_blank" rel="noopener noreferrer">
          <img :src="mod.image" alt="" loading="lazy" referrerpolicy="no-referrer" />
          <span>{{ mod.title }}</span>
        </a>
      </div>
    </section>

    <section>
      <div class="home-heading">
        <h2>{{ copy.articles.title }}</h2>
      </div>
      <VkArticleWidget />
    </section>

    <section class="home-community">
      <div>
        <h2>{{ copy.community.title }}</h2>
        <p>{{ copy.community.text }}</p>
      </div>
      <div class="home-actions">
        <a v-for="link in copy.community.links" :key="link.href" class="home-button" :href="link.href" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="brandIcons[link.icon]" /></svg>
          {{ link.text }}
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 88px;
  max-width: 1152px;
  margin: 0 auto;
  padding: 72px 24px 88px;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.home-hero {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 56px;
  align-items: center;
}

/* Заголовок и описание оформлены как в стандартном первом экране VitePress */
.home-hero h1 {
  width: fit-content;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.17;
  letter-spacing: -0.4px;
  background: var(--vp-home-hero-name-background);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: var(--vp-home-hero-name-color);
}

.home-lead {
  margin-top: 12px;
  font-size: 18px;
  font-weight: 500;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

@media (min-width: 640px) {
  .home-hero h1 {
    font-size: 48px;
  }

  .home-lead {
    font-size: 20px;
  }
}

@media (min-width: 960px) {
  .home-hero h1 {
    font-size: 56px;
  }

  .home-lead {
    font-size: 24px;
    line-height: 1.5;
  }
}

.home-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.home-hero .home-actions {
  margin-top: 28px;
}

.home-button {
  display: inline-flex;
  align-items: center;
  min-height: 46px;
  padding: 8px 22px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  background: var(--vp-c-default-soft);
  transition: background-color 0.2s;
}

.home-button:hover {
  background: var(--vp-c-default-3);
}

.home-button--main {
  color: var(--vp-button-brand-text);
  background: var(--vp-button-brand-bg);
}

.home-button--main:hover {
  background: var(--vp-button-brand-hover-bg);
}

.home-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 24px;
  margin-bottom: 24px;
}

.home h2 {
  font-size: 30px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.01em;
}

.home-heading a {
  font-size: 15px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
}

.home-heading a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.home-card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
}

.home-news {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.home-tile {
  display: flex;
  flex-direction: column;
  padding: 24px;
  overflow: hidden;
  transition: border-color 0.2s;
}

.home-tile--wide {
  grid-column: span 2;
}

a.home-tile:hover {
  border-color: var(--vp-c-brand-1);
}

.home-tile__shot {
  width: calc(100% + 48px);
  max-width: none;
  aspect-ratio: 16 / 9;
  margin: -24px -24px 20px;
  object-fit: cover;
}

.home-tile__icon {
  flex: none;
  width: 1.3em;
  height: 1.3em;
  fill: none;
  stroke: var(--vp-c-brand-1);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.home-tile__games {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: auto;
  padding-bottom: 24px;
}

.home-tile__games li {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 17px;
  font-weight: 500;
}

.home-tile h3,
.home-path h3 {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
}

.home-tile h3 {
  display: flex;
  gap: 10px;
}

.home-tile--wide h3 {
  font-size: 26px;
}

.home-tile p {
  max-width: 34em;
  margin-top: 8px;
  font-size: 15px;
  color: var(--vp-c-text-2);
}

.home-start {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.home-path {
  padding: 24px 24px 12px;
}

.home-path ul {
  margin-top: 12px;
}

.home-path li + li {
  border-top: 1px solid var(--vp-c-divider);
}

.home-path a {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 52px;
  font-size: 16px;
  transition: color 0.2s;
}

.home-path a:hover {
  color: var(--vp-c-brand-1);
}

.home-path svg {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.home-path span {
  flex: 1;
}

.home-path .home-path__icon {
  width: 24px;
  height: 24px;
  stroke: var(--vp-c-brand-1);
  stroke-width: 1.6;
}

.home-mods {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.home-mod img {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  object-fit: cover;
  background: var(--vp-c-bg-soft);
}

.home-mod span {
  display: block;
  margin-top: 10px;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
}

.home-mod:hover span {
  color: var(--vp-c-brand-1);
}

.home-community {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-top: 40px;
  border-top: 1px solid var(--vp-c-divider);
}

.home-community p {
  max-width: 30em;
  margin-top: 6px;
  color: var(--vp-c-text-2);
}

.home-community .home-button {
  gap: 10px;
}

.home-community svg {
  width: 20px;
  height: 20px;
  fill: currentColor;
}

.home a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

@media (max-width: 899px) {
  .home {
    gap: 60px;
    padding: 36px 24px 60px;
  }

  .home-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
  }

  .home-news,
  .home-mods {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .home-news,
  .home-start {
    grid-template-columns: minmax(0, 1fr);
  }

  .home-tile--wide {
    grid-column: auto;
  }

  .home-tile--wide h3 {
    font-size: 22px;
  }

  .home h2 {
    font-size: 26px;
  }
}
</style>
