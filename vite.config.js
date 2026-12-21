import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Latest YouTube video, written daily by scripts/update-video.mjs (null = nothing new)
const escape = (s) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  )

function videoSection(video) {
  const url = `https://www.youtube.com/watch?v=${video.id}`
  const date = new Date(video.published).toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Berlin',
  })
  const previous = video.previous
    ? `Davor: <a href="https://www.youtube.com/watch?v=${video.previous.id}">${escape(video.previous.title)}</a> · `
    : ''
  return `<section class="section video" id="neu" aria-labelledby="neu-label">
        <h2 id="neu-label" class="label">Neu auf YouTube</h2>
        <div>
          <a class="video__card" href="${url}" data-animate>
            <span class="video__thumb">
              <img src="/video/thumb.jpg" alt="" width="1280" height="720" loading="lazy" />
              <span class="video__play" aria-hidden="true"></span>
            </span>
            <span class="video__text">
              <span class="video__meta"><b>Neu</b> · ${date}</span>
              <span class="video__title">${escape(video.title)}</span>
              ${video.description ? `<span class="video__desc">${escape(video.description)}</span>` : ''}
              <span class="arrow">Video auf YouTube ansehen</span>
            </span>
          </a>
          <p class="video__more" data-animate>
            ${previous}<a class="arrow" href="https://www.youtube.com/@JerryErbs">Alle Videos</a>
          </p>
        </div>
      </section>`
}

const videoPlugin = {
  name: 'latest-video',
  transformIndexHtml(html) {
    const video = JSON.parse(readFileSync(resolve(import.meta.dirname, 'src/data/video.json')))
    return html
      .replace('<!-- video-section -->', video ? videoSection(video) : '')
      .replace(
        '<!-- video-dot -->',
        video
          ? '<span class="social__dot"><span class="screenreader"> (neues Video)</span></span>'
          : ''
      )
  },
}

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  plugins: [videoPlugin],
  build: {
    // GitHub Pages serves the site from docs/ on master
    outDir: '../docs',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'src/index.html'),
        impressum: resolve(import.meta.dirname, 'src/impressum/index.html'),
        datenschutz: resolve(import.meta.dirname, 'src/datenschutz/index.html'),
        ueberMich: resolve(import.meta.dirname, 'src/ueber-mich/index.html'),
        kontakt: resolve(import.meta.dirname, 'src/kontakt/index.html'),
      },
    },
  },
})
