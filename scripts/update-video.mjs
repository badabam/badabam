// Finds the latest long YouTube video (no Shorts) and writes src/data/video.json.
// Runs daily via .github/workflows/video.yml. Settings in video.config.json:
//   handle     YouTube handle, used to look up the channel ID
//   channelId  optional, skips the lookup
//   days       how long a video counts as "new" and is shown on the site
//   pin        optional video ID that stays on the site regardless of age
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const config = JSON.parse(await readFile(new URL('video.config.json', root), 'utf8'))
const dataFile = new URL('src/data/video.json', root)
const thumbDir = new URL('public/video/', root)
const headers = { 'user-agent': 'Mozilla/5.0 (jerryerbs.de video check)', 'accept-language': 'en' }

const decode = (s = '') =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .trim()

async function channelId() {
  if (config.channelId) return config.channelId
  const res = await fetch(`https://www.youtube.com/${config.handle}`, { headers })
  const html = await res.text()
  const match =
    html.match(
      /<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/
    ) || html.match(/"externalId":"(UC[\w-]{22})"/)
  if (!match) throw new Error(`Channel ID for ${config.handle} not found`)
  return match[1]
}

async function isShort(id) {
  const res = await fetch(`https://www.youtube.com/shorts/${id}`, { headers, redirect: 'manual' })
  return res.status === 200
}

function parseFeed(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: e.match(/<yt:videoId>(.*?)<\/yt:videoId>/)[1],
    title: decode(e.match(/<title>([\s\S]*?)<\/title>/)?.[1]),
    published: e.match(/<published>(.*?)<\/published>/)[1],
    description: decode(e.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1]),
  }))
}

function teaser(text) {
  const first = text.split(/\n\s*\n|\n/)[0].trim()
  if (first.length <= 180) return first
  return first.slice(0, first.lastIndexOf(' ', 177)) + ' …'
}

async function saveThumb(id) {
  for (const size of ['maxresdefault', 'hqdefault']) {
    const res = await fetch(`https://i.ytimg.com/vi/${id}/${size}.jpg`, { headers })
    if (res.ok) {
      await mkdir(thumbDir, { recursive: true })
      await writeFile(new URL('thumb.jpg', thumbDir), Buffer.from(await res.arrayBuffer()))
      return
    }
  }
  throw new Error(`No thumbnail for ${id}`)
}

const feed = await fetch(
  `https://www.youtube.com/feeds/videos.xml?channel_id=${await channelId()}`,
  { headers }
)
if (!feed.ok) throw new Error(`Feed: HTTP ${feed.status}`)

const videos = []
for (const video of parseFeed(await feed.text())) {
  if (!(await isShort(video.id))) videos.push(video)
}

const pinned = config.pin && videos.find((v) => v.id === config.pin)
const latest = pinned || videos[0]
const ageDays = latest ? (Date.now() - new Date(latest.published)) / 86_400_000 : Infinity
const show = latest && (pinned || ageDays <= config.days)

let result = null
if (show) {
  const previous = videos.find((v) => v.id !== latest.id)
  result = {
    id: latest.id,
    title: latest.title,
    published: latest.published,
    description: teaser(latest.description),
    previous: previous ? { id: previous.id, title: previous.title } : null,
  }
  await saveThumb(latest.id)
} else {
  await rm(thumbDir, { recursive: true, force: true })
}

const before = await readFile(dataFile, 'utf8').catch(() => '')
const after = JSON.stringify(result, null, 2) + '\n'
if (before !== after) await writeFile(dataFile, after)
console.log(show ? `Showing: ${latest.title}` : 'No new video, section hidden')
