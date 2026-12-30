<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import VkArticleWidget from './VkArticleWidget.vue'
import { data as builtRelease, type GithubRelease } from './release.data.mts'
import enCopy from '../docs/main/en/download.json'
import ruCopy from '../docs/main/ru/download.json'

const apiUrl = 'https://api.github.com/repos/ixray-team/ixray-1.6-stcop/releases/latest'

const icons = {
  game: 'M7 7h10a5 5 0 0 1 4.9 6l-.7 3.4a2.6 2.6 0 0 1-4.5 1.2L14.500 15h-5l-2.200 2.600a2.600 2.600 0 0 1-4.500-1.200L2.100 13A5 5 0 0 1 7 7ZM8 9.500v3M6.500 11h3M15.500 11h.01M17.500 11h.01',
  developer: 'm8 7-5 5 5 5M16 7l5 5-5 5M13.500 4.500l-3 15',
  editors: 'M12 3 4 7.500v9L12 21l8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9',
  utilities: 'M14.500 6.500a4.500 4.500 0 0 1 5.800-1.300L17 8.500l.5 2 2 .5 1.900-1.900a4.500 4.500 0 0 1-6.300 4.700L8.500 20.400a2 2 0 0 1-2.900-2.900l6.600-6.600a4.500 4.500 0 0 1 2.300-4.400Z',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01M12 7h4M12 17h4',
  rolling: 'M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5',
}

const platformIcons = {
  windows: 'M0 0h11.400v11.400H0zM12.600 0H24v11.400H12.600zM0 12.600h11.400V24H0zM12.600 12.600H24V24H12.600z',
  // Simple Icons, CC0
  linux: 'M12.504 0q-.232 0-.48.021c-4.226.333-3.105 4.807-3.17 6.298c-.076 1.092-.3 1.953-1.05 3.02c-.885 1.051-2.127 2.75-2.716 4.521c-.278.832-.41 1.684-.287 2.489a.4.4 0 0 0-.11.135c-.26.268-.45.6-.663.839c-.199.199-.485.267-.797.4c-.313.136-.658.269-.864.68c-.09.189-.136.394-.132.602c0 .199.027.4.055.536c.058.399.116.728.04.97c-.249.68-.28 1.145-.106 1.484c.174.334.535.47.94.601c.81.2 1.91.135 2.774.6c.926.466 1.866.67 2.616.47c.526-.116.97-.464 1.208-.946c.587-.003 1.23-.269 2.26-.334c.699-.058 1.574.267 2.577.2c.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071s1.592-.536 2.257-1.306c.631-.765 1.683-1.084 2.378-1.503c.348-.199.629-.469.649-.853c.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926c-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.36.36 0 0 0-.19-.064c.431-1.278.264-2.55-.173-3.694c-.533-1.41-1.465-2.638-2.175-3.483c-.796-1.005-1.576-1.957-1.56-3.368c.026-2.152.236-6.133-3.544-6.139m.529 3.405h.013c.213 0 .396.062.584.198c.19.135.33.332.438.533c.105.259.158.459.166.724c0-.02.006-.04.006-.06v.105l-.004-.021l-.004-.024a1.8 1.8 0 0 1-.15.706a.95.95 0 0 1-.213.335a1 1 0 0 0-.088-.042c-.104-.045-.198-.064-.284-.133a1.3 1.3 0 0 0-.22-.066c.05-.06.146-.133.183-.198q.08-.193.088-.402v-.02a1.2 1.2 0 0 0-.061-.4c-.045-.134-.101-.2-.183-.333c-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 0 0-.205.334a1.2 1.2 0 0 0-.09.4v.019q.002.134.02.267c-.193-.067-.438-.135-.607-.202a2 2 0 0 1-.018-.2v-.02a1.8 1.8 0 0 1 .15-.768a1.08 1.08 0 0 1 .43-.533a1 1 0 0 1 .594-.2zm-2.962.059h.036c.142 0 .27.048.399.135c.146.129.264.288.344.465c.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024c-.152.055-.274.135-.393.2q.018-.136.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.6.6 0 0 0-.166-.267a.25.25 0 0 0-.183-.064h-.021c-.071.006-.13.04-.186.132a.55.55 0 0 0-.12.27a1 1 0 0 0-.023.33v.015c.012.135.037.2.08.334c.046.134.098.2.166.268q.014.014.034.024c-.07.057-.117.07-.176.136a.3.3 0 0 1-.131.068a2.6 2.6 0 0 1-.275-.402a1.8 1.8 0 0 1-.155-.667a1.8 1.8 0 0 1 .08-.668a1.4 1.4 0 0 1 .283-.535c.128-.133.26-.2.418-.2m1.37 1.706c.332 0 .733.065 1.216.399c.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.57.57 0 0 1 .016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465c-.276.135-.588.292-1.012.267a1.1 1.1 0 0 1-.448-.067a4 4 0 0 1-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71q-.104-.403.193-.6c.224-.135.38-.271.483-.336c.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601c.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473c.286.534.855 1.659 1.102 3.024c.156-.005.33.018.513.064c.646-1.671-.546-3.467-1.089-3.966c-.22-.2-.232-.335-.123-.335c.59.534 1.365 1.572 1.646 2.757c.13.535.16 1.104.021 1.67c.067.028.135.06.205.067c1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224c-.915-.4-1.646-.336-1.77.465c-.008.043-.013.066-.018.135c-.068.023-.139.053-.209.064c-.43.268-.662.669-.793 1.187c-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35c-1.5 1.072-3.58 1.538-5.348.334a2.7 2.7 0 0 0-.402-.533a1.5 1.5 0 0 0-.275-.333c.182 0 .338-.03.465-.067a.62.62 0 0 0 .314-.334c.108-.267 0-.697-.345-1.163s-.931-.995-1.788-1.521c-.63-.4-.986-.87-1.15-1.396c-.165-.534-.143-1.085-.015-1.645c.245-1.07.873-2.11 1.274-2.763c.107-.065.037.135-.408.974c-.396.751-1.14 2.497-.122 3.854a8.1 8.1 0 0 1 .647-2.876c.564-1.278 1.743-3.504 1.836-5.268c.048.036.217.135.289.202c.218.133.38.333.59.465c.21.201.477.335.876.335q.058.005.11.006c.412 0 .73-.134.997-.268c.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377c.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876c.085.4.154.78.409 1.066c.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595c-.63.401-1.746.712-2.457 1.57c-.618.737-1.37 1.14-2.036 1.191c-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69c.176-.668.428-1.344.463-1.897c.037-.714.076-1.335.195-1.814c.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01q.08 0 .157.014c.376.055.706.333 1.023.752l.91 1.664l.003.003c.243.533.754 1.064 1.189 1.637c.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294c-.645.135-1.52.002-2.395-.464c-.968-.536-2.118-.469-2.857-.602q-.553-.1-.723-.4c-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118c-.055-.401-.083-.71.043-.94c.16-.334.396-.4.69-.533c.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838c.19-.201.38-.336.663-.336m7.159-9.074c-.435.201-.945.535-1.488.535c-.542 0-.97-.267-1.28-.466c-.154-.134-.28-.268-.373-.335c-.164-.134-.144-.333-.074-.333c.109.016.129.134.199.2c.096.066.215.2.36.333c.292.2.68.467 1.167.467c.485 0 1.053-.267 1.398-.466c.195-.135.445-.334.648-.467c.156-.136.149-.267.279-.267c.128.016.034.134-.147.332a8 8 0 0 1-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05c.074-.043.18-.027.26.004c.063 0 .16.067.15.135c-.006.049-.085.066-.135.066c-.055 0-.092-.043-.141-.068c-.052-.018-.146-.008-.163-.065m-.551 0c-.02.058-.113.049-.166.066c-.047.025-.086.068-.14.068c-.05 0-.13-.02-.136-.068c-.01-.066.088-.133.15-.133c.08-.031.184-.047.259-.005c.019.009.036.03.03.05v.02h.003z',
}

const { lang } = useData()
const isEnglish = computed(() => lang.value.startsWith('en'))
const locale = computed(() => (isEnglish.value ? 'en-US' : 'ru-RU'))
const copy = computed(() => (isEnglish.value ? enCopy : ruCopy))

const release = ref<GithubRelease | null>(builtRelease)
const failed = ref(false)
const linuxOpen = ref(false)
const gameId = ref('cop')

const gameTitle = computed(
  () => copy.value.games.items.find(({ id }) => id === gameId.value)?.title ?? ''
)
const withGame = (text: string) => text.replace('{game}', gameTitle.value)

// Данные уже встроены при сборке, запрос нужен, только если с тех пор вышел новый релиз.
onMounted(async () => {
  try {
    const response = await fetch(apiUrl, { headers: { Accept: 'application/vnd.github+json' } })
    if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`)
    release.value = await response.json()
  } catch (err) {
    failed.value = !release.value
    console.warn('Download: failed to load release', err)
  }
})

const findAsset = (...keywords: string[]) =>
  release.value?.assets.find(
    ({ name }) =>
      !/linux|ubuntu/i.test(name) &&
      keywords.every((keyword) => name.toLowerCase().includes(keyword))
  )

// Не в каждом релизе есть release-конфигурация, тогда берём mixed, но не debug.
const findBuild = (...keywords: string[]) =>
  findAsset(...keywords, 'release') ?? findAsset(...keywords, 'mixed')

// Сборки под конкретную игру заканчиваются на -cop.zip, -cs.zip или -soc.zip.
const findGameAsset = (...keywords: string[]) => findAsset(...keywords, `-${gameId.value}.`)

const formatSize = (bytes: number) =>
  new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0 }).format(bytes / 1024 ** 2) +
  (isEnglish.value ? '\u00a0MB' : '\u00a0МБ')

const version = computed(() => release.value?.tag_name.replace(/^r(?=\d)/, '') ?? '')
const releaseUrl = computed(() => release.value?.html_url ?? copy.value.releasePage)

const status = computed(() => {
  if (failed.value) return copy.value.error
  if (!release.value) return ''
  const date = new Date(release.value.published_at).toLocaleDateString(locale.value, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
  return copy.value.released.replace('{version}', version.value).replace('{date}', date)
})

const editions = computed(() => {
  const { game, developer } = copy.value.editions
  return [
    { ...game, icon: icons.game, file: findGameAsset('-engine-', '-game-') },
    { ...developer, icon: icons.developer, file: findGameAsset('-engine-', '-develop-') },
  ]
})

const tools = computed(() => {
  const { editors, utilities, server } = copy.value.more
  return [
    {
      ...editors,
      linux: null,
      icon: icons.editors,
      file: findGameAsset('-editors-'),
      libraries: findBuild('editors', '-lib'),
    },
    {
      ...utilities,
      icon: icons.utilities,
      file: findBuild('utilities', '-bin'),
      libraries: findBuild('utilities', '-lib'),
    },
    {
      ...server,
      linux: null,
      icon: icons.server,
      file: findBuild('server', '-bin'),
      libraries: findBuild('server', '-lib'),
    },
  ]
})

const linkHref = (href: string) => (href === 'release' ? releaseUrl.value : withBase(href))

const fileGroups = computed(() => {
  const assets = release.value?.assets ?? []
  const known = ['engine', 'editors', 'utilities', 'server'] as const
  const groupOf = (name: string) => known.find((key) => name.includes(`-${key}-`)) ?? 'other'
  return [...known, 'other' as const]
    .map((key) => ({
      title: copy.value.files.groups[key],
      files: assets.filter(({ name }) => groupOf(name) === key),
    }))
    .filter(({ files }) => files.length)
})
</script>

<template>
  <div class="dl">
    <header class="dl-hero">
      <h1>{{ copy.title }}</h1>
      <p class="dl-lead">{{ copy.lead }}</p>
      <p class="dl-status" aria-live="polite">{{ status }}</p>
    </header>

    <section>
      <fieldset class="dl-games">
        <legend>{{ copy.games.label }}</legend>
        <label v-for="item in copy.games.items" :key="item.id">
          <input v-model="gameId" type="radio" name="dl-game" :value="item.id" />
          <span>
            <img :src="withBase(`/games/${item.id}.png`)" alt="" width="28" height="28" />
            {{ item.title }}
          </span>
        </label>
      </fieldset>
      <div class="dl-editions">
        <article v-for="item in editions" :key="item.title" class="dl-card dl-edition">
          <div class="dl-edition__top">
            <svg class="dl-icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="item.icon" /></svg>
            <svg class="dl-platform" viewBox="0 0 24 24" role="img" aria-label="Windows x64">
              <title>Windows x64</title>
              <path :d="platformIcons.windows" />
            </svg>
          </div>
          <h2>{{ item.title }}</h2>
          <p class="dl-edition__desc">{{ item.description }}</p>
          <a
            class="dl-button"
            :href="item.file?.browser_download_url ?? releaseUrl"
            :aria-label="`${item.file ? copy.download : copy.onGithub}: ${item.title}`"
          >
            {{ failed || (release && !item.file) ? copy.onGithub : copy.download }}
          </a>
          <p class="dl-file">
            <template v-if="item.file">
              {{ copy.version.replace('{version}', version) }}, {{ formatSize(item.file.size) }}
            </template>
          </p>
          <div class="dl-includes">
            <p>{{ copy.includes }}</p>
            <ul>
              <li v-for="line in item.includes" :key="line">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>
                {{ line }}
              </li>
            </ul>
          </div>
        </article>
      </div>
      <nav class="dl-links">
        <a v-for="link in copy.links" :key="link.text" :href="linkHref(link.href)">{{ link.text }}</a>
      </nav>
    </section>

    <section>
      <h2 class="dl-heading">{{ copy.install.title }}</h2>
      <ol class="dl-steps">
        <li v-for="(step, index) in copy.install.steps" :key="step.title" class="dl-card">
          <span class="dl-step">{{ copy.install.step.replace('{n}', String(index + 1)) }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ withGame(step.text) }}</p>
        </li>
      </ol>
    </section>

    <section>
      <h2 class="dl-heading">{{ copy.more.title }}</h2>
      <div class="dl-tools">
        <article v-for="item in tools" :key="item.title" class="dl-card dl-tool">
          <svg class="dl-icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="item.icon" /></svg>
          <div class="dl-tool__text">
            <div class="dl-tool__title">
              <h3>{{ item.title }}</h3>
              <svg class="dl-platform" viewBox="0 0 24 24" role="img" aria-label="Windows x64">
                <title>Windows x64</title>
                <path :d="platformIcons.windows" />
              </svg>
              <button
                v-if="item.linux"
                class="dl-linux-toggle"
                type="button"
                aria-controls="dl-linux"
                :aria-expanded="linuxOpen"
                :aria-label="item.linux.toggle"
                :title="item.linux.toggle"
                @click="linuxOpen = !linuxOpen"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="platformIcons.linux" /></svg>
                <svg class="dl-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </button>
            </div>
            <p>{{ withGame(item.description) }}</p>
          </div>
          <div class="dl-tool__actions">
            <a
              class="dl-button dl-button--quiet"
              :href="item.file?.browser_download_url ?? releaseUrl"
              :aria-label="`${item.file ? copy.download : copy.onGithub}: ${item.title}`"
            >
              {{ failed || (release && !item.file) ? copy.onGithub : copy.download }}
              <span v-if="item.file">{{ formatSize(item.file.size) }}</span>
            </a>
            <a
              v-if="item.libraries"
              class="dl-link"
              :href="item.libraries.browser_download_url"
              :aria-label="`${copy.libraries}: ${item.title}`"
            >{{ copy.libraries }}</a>
          </div>
          <div v-if="item.linux" v-show="linuxOpen" id="dl-linux" class="dl-linux">
            <h4>{{ item.linux.title }}</h4>
            <p>{{ item.linux.text }}</p>
            <h4>{{ item.linux.howTitle }}</h4>
            <ol>
              <li v-for="step in item.linux.steps" :key="step">{{ step }}</li>
            </ol>
            <a class="dl-button dl-button--quiet" :href="item.linux.href" target="_blank" rel="noopener noreferrer">
              {{ item.linux.link }}
            </a>
          </div>
        </article>
        <article class="dl-card dl-tool">
          <svg class="dl-icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="icons.rolling" /></svg>
          <div class="dl-tool__text">
            <h3>{{ copy.more.rolling.title }}</h3>
            <p>{{ copy.more.rolling.description }}</p>
          </div>
          <div class="dl-tool__actions">
            <a class="dl-button dl-button--quiet" :href="withBase(copy.more.rolling.href)">
              {{ copy.more.rolling.link }}
            </a>
          </div>
        </article>
      </div>
    </section>

    <section v-if="fileGroups.length">
      <h2 class="dl-heading">{{ copy.files.title }}</h2>
      <div class="dl-files">
        <details v-for="group in fileGroups" :key="group.title">
          <summary>
            {{ group.title }}
            <span>{{ group.files.length }}</span>
          </summary>
          <table>
            <thead>
              <tr>
                <th scope="col">{{ copy.files.name }}</th>
                <th scope="col">{{ copy.files.size }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="file in group.files" :key="file.name">
                <td><a :href="file.browser_download_url">{{ file.name }}</a></td>
                <td>{{ formatSize(file.size) }}</td>
              </tr>
            </tbody>
          </table>
        </details>
      </div>
    </section>

    <section>
      <h2 class="dl-heading">{{ copy.article }}</h2>
      <VkArticleWidget />
    </section>
  </div>
</template>

<style scoped>
.dl {
  display: flex;
  flex-direction: column;
  gap: 72px;
  max-width: 1152px;
  margin: 0 auto;
  padding: 56px 24px 80px;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.dl-hero {
  margin-bottom: -32px;
  text-align: center;
}

.dl-hero h1 {
  font-size: clamp(34px, 5vw, 52px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.dl-lead {
  max-width: 34em;
  margin: 14px auto 0;
  font-size: 18px;
  text-wrap: balance;
}

/* Высота зарезервирована, чтобы страница не прыгала после ответа GitHub */
.dl-status {
  min-height: 24px;
  margin-top: 8px;
  font-size: 15px;
  line-height: 24px;
  text-wrap: balance;
  color: var(--vp-c-text-2);
}

.dl-card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
}

.dl-icon {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  fill: none;
  stroke: var(--vp-c-brand-1);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.dl-games {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 0 0 24px;
  padding: 0;
  border: 0;
}

.dl-games legend {
  margin: 0 auto 8px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.dl-games label {
  position: relative;
  cursor: pointer;
}

.dl-games input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.dl-games span {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 18px 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  transition: border-color 0.2s, background-color 0.2s;
}

.dl-games label:hover span {
  border-color: var(--vp-c-brand-1);
}

.dl-games input:checked + span {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.dl-games input:focus-visible + span {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.dl-editions,
.dl-steps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

/* Общие строки сетки держат кнопки и списки соседних карточек на одном уровне */
.dl-edition {
  display: grid;
  grid-row: span 6;
  grid-template-rows: subgrid;
  gap: 0;
  padding: 28px;
}

.dl-edition__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.dl-platform {
  width: 24px;
  height: 24px;
  fill: #0078d4;
}

.dark .dl-platform {
  fill: #2b9df4;
}

.dl-edition h2 {
  margin-top: 16px;
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
}

.dl-edition__desc {
  margin: 8px 0 20px;
  font-size: 15px;
}

.dl-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 46px;
  padding: 8px 20px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--vp-button-brand-text);
  background: var(--vp-button-brand-bg);
  transition: background-color 0.2s;
}

.dl-button:hover {
  background: var(--vp-button-brand-hover-bg);
}

.dl-button--quiet {
  min-height: 40px;
  font-size: 14px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-default-soft);
}

.dl-button--quiet:hover {
  background: var(--vp-c-default-3);
}

.dl-button span {
  font-weight: 400;
}

.dl-file {
  min-height: 20px;
  margin-top: 10px;
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  color: var(--vp-c-text-2);
}

.dl-includes {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 14px;
}

.dl-includes p {
  font-weight: 600;
}

.dl-includes li {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.dl-includes svg {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 2px;
  fill: none;
  stroke: var(--vp-c-brand-1);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.dl-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 32px;
  margin-top: 24px;
}

.dl-links a,
.dl-link,
.dl-files a {
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
}

.dl-links a:hover,
.dl-link:hover,
.dl-files a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.dl-heading {
  margin-bottom: 20px;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.dl-steps li {
  padding: 24px;
}

.dl-step {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.dl-steps h3 {
  margin-top: 14px;
  font-size: 18px;
  font-weight: 600;
}

.dl-steps p,
.dl-tool p {
  margin-top: 4px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.dl-tools {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dl-tool {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  padding: 20px 24px;
}

.dl-tool__text {
  flex: 1;
}

.dl-tool__title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
}

.dl-tool__title .dl-platform {
  width: 16px;
  height: 16px;
}

.dl-linux-toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 6px 0 8px;
  border-radius: 6px;
  background: var(--vp-c-default-soft);
  transition: background-color 0.2s;
}

.dl-linux-toggle:hover {
  background: var(--vp-c-default-3);
}

.dl-linux-toggle svg {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.dl-linux-toggle .dl-chevron {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.2s;
}

.dl-linux-toggle[aria-expanded='true'] .dl-chevron {
  transform: rotate(180deg);
}

.dl-linux {
  flex-basis: 100%;
  padding-top: 20px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 14px;
}

.dl-linux h4 {
  font-size: 15px;
  font-weight: 600;
}

.dl-linux p {
  max-width: 70ch;
  margin-bottom: 16px;
}

.dl-linux ol {
  max-width: 70ch;
  margin: 6px 0 18px;
  padding-left: 1.4em;
  list-style: decimal;
  overflow-wrap: anywhere;
}

.dl-linux li + li {
  margin-top: 4px;
}

.dl-tool h3 {
  font-size: 17px;
  font-weight: 600;
}

.dl-tool__actions {
  display: flex;
  flex-direction: row-reverse;
  flex-shrink: 0;
  align-items: center;
  gap: 20px;
}

.dl-tool .dl-button {
  min-width: 150px;
}

.dl-files details {
  border-top: 1px solid var(--vp-c-divider);
}

.dl-files details:last-child {
  border-bottom: 1px solid var(--vp-c-divider);
}

.dl-files summary {
  padding: 16px 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
}

.dl-files summary:hover {
  color: var(--vp-c-brand-1);
}

.dl-files summary span {
  margin-left: 6px;
  font-weight: 400;
  color: var(--vp-c-text-2);
}

.dl-files table {
  width: 100%;
  margin-bottom: 16px;
  border-collapse: collapse;
  font-size: 14px;
}

.dl-files th {
  font-weight: 500;
  color: var(--vp-c-text-2);
}

.dl-files th,
.dl-files td {
  padding: 8px 4px 8px 22px;
  text-align: left;
  overflow-wrap: anywhere;
}

.dl-files th:last-child,
.dl-files td:last-child {
  width: 100px;
  text-align: right;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.dl a:focus-visible,
.dl button:focus-visible,
.dl summary:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

@media (max-width: 899px) {
  .dl {
    gap: 52px;
    padding-top: 32px;
  }

  .dl-hero {
    margin-bottom: -20px;
  }

  .dl-editions,
  .dl-steps {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 639px) {
  .dl-edition {
    padding: 22px;
  }

  .dl-tool {
    gap: 14px;
    padding: 20px;
  }

  .dl-tool__text {
    flex-basis: calc(100% - 46px);
  }

  .dl-tool__actions {
    flex-direction: row;
    width: 100%;
  }
}
</style>
