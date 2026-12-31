// Takes the current mod ratings from the AP-PRO catalog and writes them into the mod lists.
// A mod takes part when it has a "catalog" link. If a rating cannot be read, the saved one stays:
// this script must never break the build.
import { readFileSync, writeFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const Files = ['ru', 'en'].map((Lang) => `docs/mods/${Lang}/released/mods.json`)
const Catalog = 'https://ap-pro.ru/stuff/'
const PauseMs = 300
const TimeoutMs = 10_000
const MaxFailsInRow = 3

const warn = (Text) => console.warn(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}Ratings: ${Text}`)

async function loadRating(Url) {
  const Response = await fetch(Url, { signal: AbortSignal.timeout(TimeoutMs) })
  if (!Response.ok) throw new Error(`HTTP ${Response.status}`)

  const Rating = Number((await Response.text()).match(/"ratingValue":\s*"?([\d.]+)/)?.[1])
  if (!(Rating >= 1 && Rating <= 10)) throw new Error('no rating on the page')
  return Rating.toFixed(1)
}

async function loadRatings(Urls) {
  const Ratings = new Map()
  let FailsInRow = 0

  for (const Url of Urls) {
    try {
      Ratings.set(Url, await loadRating(Url))
      FailsInRow = 0
    } catch (Err) {
      warn(`${Url}: ${Err.message}`)
      if (++FailsInRow === MaxFailsInRow) {
        warn('AP-PRO does not answer properly, the remaining ratings stay as saved')
        break
      }
    }
    await sleep(PauseMs)
  }
  return Ratings
}

// Edits the text instead of re-serializing the JSON, to keep the file's formatting.
function applyRatings(Text, Mods, Ratings) {
  let Changed = 0
  for (const Mod of Mods) {
    const Rating = Ratings.get(Mod.catalog)
    const Score = `Ap-Pro: ${Rating}`
    if (!Rating || Mod.score === Score) continue

    const Start = Text.indexOf(`"id": ${JSON.stringify(Mod.id)}`)
    const End = Text.indexOf('"id":', Start + 1)
    const Entry = Text.slice(Start, End < 0 ? undefined : End)
    const NewEntry = Mod.score
      ? Entry.replace(/"score": "[^"]*"/, `"score": "${Score}"`)
      : Entry.replace(/(\r?\n\s*)"catalog":/, `$1"score": "${Score}",$&`)
    if (Start < 0 || NewEntry === Entry) {
      warn(`${Mod.id}: could not write the rating`)
      continue
    }

    Text = Text.slice(0, Start) + NewEntry + Text.slice(Start + Entry.length)
    console.log(`Ratings: ${Mod.id} ${Mod.score ?? 'none'} -> ${Score}`)
    Changed++
  }
  JSON.parse(Text.replace(/^\uFEFF/, ''))
  return { Text, Changed }
}

try {
  const Lists = Files.map((File) => {
    const Text = readFileSync(File, 'utf8')
    const Mods = JSON.parse(Text.replace(/^\uFEFF/, '')).mods.filter((Mod) => Mod.catalog?.startsWith(Catalog))
    return { File, Text, Mods }
  })
  const Urls = new Set(Lists.flatMap((List) => List.Mods.map((Mod) => Mod.catalog)))
  const Ratings = await loadRatings(Urls)

  for (const { File, Text, Mods } of Lists) {
    const Result = applyRatings(Text, Mods, Ratings)
    if (Result.Changed) writeFileSync(File, Result.Text)
  }
  console.log(`Ratings: ${Ratings.size} of ${Urls.size} received`)
} catch (Err) {
  warn(Err.message)
}
