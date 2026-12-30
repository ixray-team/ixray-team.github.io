import fs from 'node:fs'
import { defineLoader } from 'vitepress'

interface HomeMod {
  id: string
  title: string
  link?: string
  image?: string
}

export interface HomeMods {
  total: number
  latest: HomeMod[]
}

declare const data: Record<'ru' | 'en', HomeMods>
export { data }

const latestCount = 4

// Свежие моды стоят в начале каталога, моды без настоящей обложки пропускаем.
const readMods = (file: string): HomeMods => {
  const { mods }: { mods: HomeMod[] } = JSON.parse(
    fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
  )
  return {
    total: mods.length,
    latest: mods
      .filter(({ image }) => image && !image.includes('dummyimage.com'))
      .slice(0, latestCount)
      .map(({ id, title, link, image }) => ({ id, title, link, image })),
  }
}

export default defineLoader({
  watch: ['../docs/mods/*/released/mods.json'],
  load(files): Record<'ru' | 'en', HomeMods> {
    const find = (lang: string) => {
      const file = files.find((path) => path.replace(/\\/g, '/').includes(`/${lang}/released/`))
      if (!file) throw new Error(`Home: mods.json not found for ${lang}`)
      return file
    }
    return { ru: readMods(find('ru')), en: readMods(find('en')) }
  },
})
