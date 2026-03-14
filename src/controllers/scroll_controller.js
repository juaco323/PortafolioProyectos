import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    // Intersection Observer para animaciones al scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in')
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    // Observar todos los elementos con data-observe
    document.querySelectorAll('[data-observe]').forEach(el => {
      observer.observe(el)
    })

    // Smooth scroll para navegación
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href')
        if (href !== '#') {
          e.preventDefault()
          const target = document.querySelector(href)
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }
      })
    })

    // Navbar active highlight
    this.updateNavbarActive()
    window.addEventListener('scroll', () => this.updateNavbarActive())
  }

  updateNavbarActive() {
    const sections = document.querySelectorAll('section[id]')
    const navLinks = document.querySelectorAll('nav a[href^="#"]')

    let current = ''
    sections.forEach(section => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.clientHeight
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id')
      }
    })

    navLinks.forEach(link => {
      link.classList.remove('text-accent')
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-accent')
      }
    })
  }
}
