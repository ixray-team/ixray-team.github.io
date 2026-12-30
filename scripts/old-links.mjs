// The site used to live at /ixray-1.6-stcop/. Writes a small page for every old address
// that sends the visitor to the same page at its new address.
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const Dist = 'config/.vitepress/dist'
const OldBase = 'ixray-1.6-stcop'
const Origin = 'https://ixray-team.github.io'

const Pages = readdirSync(Dist, { recursive: true })
  .map((Name) => Name.replaceAll('\\', '/'))
  .filter((Name) => Name.endsWith('.html') && Name !== '404.html' && !Name.startsWith(`${OldBase}/`))

for (const Page of Pages) {
  const Target = encodeURI(`/${Page.replace(/(^|\/)index\.html$/, '$1')}`)
  const File = join(Dist, OldBase, Page)
  mkdirSync(dirname(File), { recursive: true })
  writeFileSync(File, `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>IX-Ray Platform</title>
<link rel="canonical" href="${Origin}${Target}">
<script>location.replace(${JSON.stringify(Target)} + location.search + location.hash)</script>
<meta http-equiv="refresh" content="1; url=${Target}">
</head>
<body><a href="${Target}">${Origin}${Target}</a></body>
</html>
`)
}

console.log(`Old links: ${Pages.length}`)
