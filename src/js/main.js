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

// Hero: topic tags are unmasked one at a time, above the name or below the subtitle
const slots = [...document.querySelectorAll('.hero__slot')]
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (slots.length && !reduceMotion) {
  const topics = [
    'Organisationsentwicklung',
    'Change Management',
    'Digitalisierung',
    'Trust',
    'AZAV-Weiterbildungen',
    'Bildungsgutschein',
    'Bildungsträger',
    'Engineering',
    'Product Design',
  ]
  let index = 0

  const spawn = () => {
    if (document.hidden) {
      setTimeout(spawn, 1000)
      return
    }
    // Stop after the quick run and two slow runs, so nothing moves forever
    if (index >= topics.length * 3) return
    const visible = slots.filter((slot) => slot.offsetParent !== null)
    const slot = visible[index % visible.length]
    const tag = document.createElement('span')
    tag.className = 'hero__tag'
    tag.textContent = topics[index % topics.length]
    // Right after load all topics run through once quickly, then again from the start at normal pace
    const burst = index < topics.length
    if (burst) tag.style.setProperty('--tag-duration', '0.75s')
    index += 1
    slot.append(tag)
    const room = Math.max(0, slot.clientWidth - tag.offsetWidth - 80)
    // Desktop: random spot in the text column. Mobile: centred on the screen
    // (minus half the slow glide, so it sits in the middle while visible)
    const centre = (slot.clientWidth - tag.offsetWidth) / 2 - 5
    tag.style.left = `${visible.length > 1 ? Math.random() * room : centre}px`
    // Only one tag at a time: the next one starts after this one is gone
    tag.addEventListener('animationend', (event) => {
      if (event.animationName !== 'hero-tag-mask') return
      tag.remove()
      setTimeout(spawn, burst ? 0 : 250)
    })
  }

  setTimeout(spawn, 900)
}
