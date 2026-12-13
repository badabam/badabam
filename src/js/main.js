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

// Keep one contact tab open at all times
document.querySelectorAll('.contact summary').forEach((summary) => {
  summary.addEventListener('click', (event) => {
    if (event.currentTarget.parentElement.open) {
      event.preventDefault()
    }
  })
})
