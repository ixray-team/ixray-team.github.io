export interface GithubAsset {
  name: string
  size: number
  browser_download_url: string
}

export interface GithubRelease {
  tag_name: string
  published_at: string
  html_url: string
  assets: GithubAsset[]
}

const apiUrl = 'https://api.github.com/repos/ixray-team/ixray-1.6-stcop/releases/latest'

declare const data: GithubRelease | null
export { data }

// Релиз встраивается в страницу при сборке: у посетителей за общим IP (WARP, VPN)
// GitHub API часто отвечает отказом из-за лимита в 60 запросов в час.
export default {
  async load(): Promise<GithubRelease | null> {
    const token = process.env.GITHUB_TOKEN
    try {
      const response = await fetch(apiUrl, {
        headers: {
          Accept: 'application/vnd.github+json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`)
      const { tag_name, published_at, html_url, assets }: GithubRelease = await response.json()
      return {
        tag_name,
        published_at,
        html_url,
        assets: assets.map(({ name, size, browser_download_url }) => ({
          name,
          size,
          browser_download_url,
        })),
      }
    } catch (err) {
      // На сервере сборки лучше оставить прошлую версию сайта, чем выложить страницу без ссылок.
      if (process.env.CI) throw err
      console.warn('Download: failed to load release', err)
      return null
    }
  },
}
