export function useScrollToSection() {
  const scrollToSection = (href, options = {}) => {
    if (typeof href !== 'string' || !href.startsWith('#')) return
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start', ...options })
    }
  }

  return { scrollToSection }
}
