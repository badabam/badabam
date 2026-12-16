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

// Hero: topic tags fade in one at a time, above the name or below the subtitle
const slots = [...document.querySelectorAll('.hero__slot')]
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (slots.length && !reduceMotion) {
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
  let index = 0

  const spawn = () => {
    if (document.hidden) return
    const visible = slots.filter((slot) => slot.offsetParent !== null)
    const slot = visible[index % visible.length]
    const tag = document.createElement('span')
    tag.className = 'hero__tag'
    if (index % 3 === 1) tag.classList.add('is-accent')
    const label = document.createElement('span')
    label.textContent = topics[index % topics.length]
    tag.append(label)
    index += 1
    slot.append(tag)
    const room = Math.max(0, slot.clientWidth - tag.offsetWidth - 80)
    tag.style.left = `${visible.length > 1 ? Math.random() * room : 0}px`
    tag.addEventListener('animationend', () => tag.remove())
  }

  const loop = () => {
    spawn()
    const duration = parseFloat(getComputedStyle(slots[0]).getPropertyValue('--tag-duration'))
    setTimeout(loop, (duration || 3.6) * 650)
  }
  setTimeout(loop, 1200)
}
