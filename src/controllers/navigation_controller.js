import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["mobileMenu", "menuButton"]

  connect() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href')
        if (href !== '#') {
          e.preventDefault()
          const target = document.querySelector(href)
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
            // Close mobile menu when clicking a link
            this.closeMenu()
          }
        }
      })
    })
  }

  toggleMenu(event) {
    event.preventDefault()
    const menu = this.mobileMenuTarget
    menu.classList.toggle('hidden')
  }

  closeMenu() {
    const menu = this.mobileMenuTarget
    menu.classList.add('hidden')
  }
}
