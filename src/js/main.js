import '../css/styles.css'

document.documentElement.classList.add('js')

// Fade elements in once they scroll into view (replaces the AOS library)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  },
  { rootMargin: '0px 0px -10% 0px' }
)

document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el))

// Hero: topic tags pop in one at a time at free spots and fade out again
const tagLayer = document.querySelector('.hero__tags')
const ticker = document.querySelector('.hero__ticker')
const mobile = window.matchMedia('(max-width: 859px)')
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (tagLayer && !reduceMotion) {
  const topics = [
    'AZAV-Weiterbildungen',
    'Digitalisierung',
    'Organisationsentwicklung',
    'Trust',
    'Bildungsgutschein',
    'Bildungsträger',
    'Engineering',
    'Product Design',
  ]
  const blockers = ['.hero h1', '.hero__sub', '.hero__portrait img'].map((sel) =>
    document.querySelector(sel)
  )
  const overlaps = (a, b, pad = 16) =>
    a.left < b.right + pad &&
    a.right > b.left - pad &&
    a.top < b.bottom + pad &&
    a.bottom > b.top - pad

  let index = 0
  let last = null

  const spawn = () => {
    if (document.hidden) return
    const tag = document.createElement('span')
    tag.className = 'hero__tag'
    if (index % 3 === 1) tag.classList.add('is-accent')
    tag.textContent = topics[index % topics.length]
    index += 1

    // Mobile: one row, each tag slides in from the left and out to the right
    if (mobile.matches && ticker) {
      tag.addEventListener('animationend', () => tag.remove())
      ticker.append(tag)
      return
    }
    tag.style.setProperty('--rot', `${Math.round(Math.random() * 12 - 6)}deg`)
    tag.style.visibility = 'hidden'
    tagLayer.append(tag)

    const box = tagLayer.getBoundingClientRect()
    const avoid = blockers.filter(Boolean).map((el) => el.getBoundingClientRect())
    if (last?.isConnected) avoid.push(last.getBoundingClientRect())

    for (let tries = 0; tries < 30; tries += 1) {
      const x = Math.random() * Math.max(0, box.width - tag.offsetWidth - 32) + 16
      const y = Math.random() * Math.max(0, box.height - tag.offsetHeight - 32) + 16
      const rect = {
        left: box.left + x,
        top: box.top + y,
        right: box.left + x + tag.offsetWidth,
        bottom: box.top + y + tag.offsetHeight,
      }
      if (!avoid.some((r) => overlaps(rect, r))) {
        tag.style.left = `${x}px`
        tag.style.top = `${y}px`
        tag.style.visibility = ''
        tag.addEventListener('animationend', () => tag.remove())
        last = tag
        return
      }
    }
    tag.remove()
  }

  const loop = () => {
    spawn()
    setTimeout(loop, mobile.matches ? 2300 : 1900)
  }
  setTimeout(loop, 1200)
}
